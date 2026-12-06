'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Globe2,
  Heart,
  Mail,
  MapPin,
  Pencil,
  Sparkles,
  UserRound,
} from 'lucide-react';

import { Avatar } from '@/components/ui/avatar';
import { ButtonLink } from '@/components/ui/button-link';
import { useAuth } from '@/features/auth/auth-provider';
import {
  firstName,
  formatMonthYear,
  formatRelative,
  friendlyWebsite,
  profileChecks,
  profileCompletion,
} from '@/features/profile/format';
import { accessRoleLabel } from '@/features/workspace/format';
import { useWorkspaces } from '@/features/workspace/workspace-provider';

export default function DashboardOverviewPage() {
  const { user } = useAuth();
  const { activeWorkspace } = useWorkspaces();

  if (!user) {
    return null;
  }

  const completion = profileCompletion(user);
  const checks = profileChecks(user);
  const remaining = checks.filter((check) => !check.done).length;

  const stats = [
    {
      label: 'Profile strength',
      value: `${completion}%`,
      note: remaining === 0 ? 'Beautifully complete' : `${remaining} little touches left`,
      icon: UserRound,
      tone: 'bg-acid',
    },
    {
      label: 'With us since',
      value: formatMonthYear(user.joinedAt),
      note: 'A lovely day, indeed',
      icon: CalendarDays,
      tone: 'bg-lilac',
    },
    {
      label: 'Your access',
      value: activeWorkspace ? accessRoleLabel(activeWorkspace.accessRole) : 'Member',
      note: activeWorkspace?.jobTitle ?? 'Add a job title',
      icon: BadgeCheck,
      tone: 'bg-sky',
    },
    {
      label: 'Last updated',
      value: formatRelative(user.updatedAt),
      note: 'Your details stay fresh',
      icon: Sparkles,
      tone: 'bg-peach',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-muted">
            {activeWorkspace?.name ?? 'Your space'}
          </p>
          <h1 className="mt-2 text-balance text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
            Welcome back, {firstName(user.name)}.
          </h1>
          <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-muted">
            Here is a gentle look at your profile and your place among{' '}
            {activeWorkspace
              ? `${activeWorkspace.memberCount} ${activeWorkspace.memberCount === 1 ? 'person' : 'people'}`
              : 'your people'}
            .
          </p>
        </div>

        <ButtonLink href="/dashboard/profile" variant="secondary">
          <Pencil className="size-3.5" aria-hidden="true" />
          Open my profile
        </ButtonLink>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div key={stat.label} className="rounded-2xl border border-ink/10 bg-panel p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
                <span className={`grid size-8 place-items-center rounded-lg ${stat.tone}`}>
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 text-xl font-bold tracking-[-0.03em]">{stat.value}</p>
              <p className="mt-1 text-xs text-muted">{stat.note}</p>
              {stat.label === 'Profile strength' ? (
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <div
                    className="h-full rounded-full bg-ink transition-all"
                    style={{ width: `${completion}%` }}
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <section className="relative mt-4 overflow-hidden rounded-[1.75rem] border border-ink/10 bg-panel">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 size-56 rounded-full bg-acid/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 left-1/3 size-48 rounded-full bg-lilac/35 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 p-5 sm:p-7 lg:flex-row lg:items-center lg:gap-8">
          <Avatar name={user.name} tone={user.avatarTone} size="xl" className="ring-4 ring-white" />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold tracking-[-0.04em]">{user.name}</h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-acid px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.1em] text-ink">
                <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                You
              </span>
              {activeWorkspace ? (
                <span className="rounded-full border border-ink/10 bg-white/70 px-2 py-0.5 text-[0.58rem] font-semibold text-muted">
                  {accessRoleLabel(activeWorkspace.accessRole)}
                </span>
              ) : null}
            </div>
            <p className="mt-1.5 max-w-xl text-pretty text-sm leading-relaxed text-muted">
              {user.headline ?? 'Add a headline to tell people what you love doing.'}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="size-3.5 text-muted/70" aria-hidden="true" />
                {user.email}
              </span>
              {activeWorkspace?.jobTitle ? (
                <span className="inline-flex items-center gap-1.5">
                  <BriefcaseBusiness className="size-3.5 text-muted/70" aria-hidden="true" />
                  {activeWorkspace.jobTitle}
                </span>
              ) : null}
              {user.location ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-muted/70" aria-hidden="true" />
                  {user.location}
                </span>
              ) : null}
              {user.website ? (
                <a
                  href={user.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-muted"
                >
                  <Globe2 className="size-3.5 text-muted/70" aria-hidden="true" />
                  {friendlyWebsite(user.website)}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="shrink-0 lg:text-right">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-ink/10 bg-white/70 px-4 py-3 text-left">
              <div className="grid size-9 place-items-center rounded-xl bg-ink text-acid">
                <Heart className="size-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted">
                  Profile strength
                </p>
                <p className="text-lg font-bold tracking-[-0.02em]">{completion}%</p>
              </div>
            </div>
            <div className="mt-3">
              <ButtonLink href="/dashboard/profile" size="sm">
                Add the finishing touches
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="space-y-4">
          <section className="rounded-[1.5rem] border border-ink/10 bg-panel p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  About you
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-[-0.03em]">
                  A few words, in your own voice
                </h2>
              </div>
              <Link
                href="/dashboard/profile"
                className="shrink-0 text-xs font-semibold text-ink underline decoration-acid decoration-2 underline-offset-4"
              >
                Edit
              </Link>
            </div>

            {user.bio ? (
              <p className="mt-4 text-pretty text-sm leading-relaxed text-ink/75">{user.bio}</p>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-ink/20 bg-canvas/50 p-5">
                <p className="text-sm font-semibold">Your story could start here.</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  A sentence or two is plenty. What do you enjoy? What are you working on? What
                  makes you, you?
                </p>
                <Link
                  href="/dashboard/profile"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-ink underline decoration-acid decoration-2 underline-offset-4"
                >
                  Write a short bio
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </Link>
              </div>
            )}

            <dl className="mt-5 grid gap-3 border-t border-ink/10 pt-5 sm:grid-cols-2">
              <div className="rounded-xl bg-canvas/50 p-3">
                <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Headline
                </dt>
                <dd className="mt-1 text-sm font-medium">{user.headline ?? 'Not added yet'}</dd>
              </div>
              <div className="rounded-xl bg-canvas/50 p-3">
                <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Location
                </dt>
                <dd className="mt-1 text-sm font-medium">{user.location ?? 'Not added yet'}</dd>
              </div>
              <div className="rounded-xl bg-canvas/50 p-3">
                <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Website
                </dt>
                <dd className="mt-1 truncate text-sm font-medium">
                  {user.website ? friendlyWebsite(user.website) : 'Not added yet'}
                </dd>
              </div>
              <div className="rounded-xl bg-canvas/50 p-3">
                <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Joined
                </dt>
                <dd className="mt-1 text-sm font-medium">{formatMonthYear(user.joinedAt)}</dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[1.5rem] border border-ink/10 bg-ink p-5 text-canvas sm:p-6">
            <div className="flex items-center gap-2 text-acid">
              <Sparkles className="size-4" aria-hidden="true" />
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">
                A little inspiration
              </p>
            </div>
            <p className="mt-3 max-w-xl text-pretty text-lg font-medium leading-relaxed tracking-[-0.01em]">
              “The best profiles are not the longest ones. They simply sound like the person behind
              them.”
            </p>
            <p className="mt-3 text-xs text-canvas/45">
              Keep it short, warm, and true. People will fill in the rest when they say hello.
            </p>
          </section>
        </div>

        <div className="space-y-4">
          <section className="rounded-[1.5rem] border border-ink/10 bg-panel p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Make it yours
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-[-0.03em]">
                  Your finishing touches
                </h2>
              </div>
              <span className="grid size-10 place-items-center rounded-xl bg-acid text-sm font-bold">
                {completion}%
              </span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-ink transition-all"
                style={{ width: `${completion}%` }}
              />
            </div>

            <ul className="mt-5 space-y-3">
              {checks.map((check) => (
                <li key={check.label} className="flex gap-3">
                  <span
                    className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                      check.done ? 'bg-emerald-500 text-white' : 'border border-ink/15 bg-canvas'
                    }`}
                  >
                    {check.done ? (
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    ) : null}
                  </span>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        check.done ? 'text-muted line-through decoration-ink/20' : 'text-ink'
                      }`}
                    >
                      {check.label}
                    </p>
                    <p className="mt-0.5 text-[0.7rem] leading-relaxed text-muted">
                      {check.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <ButtonLink
              href="/dashboard/profile"
              size="sm"
              variant={remaining === 0 ? 'secondary' : 'primary'}
              className="mt-5 w-full"
            >
              {remaining === 0 ? 'Review your profile' : 'Finish my profile'}
            </ButtonLink>
          </section>

          <section className="relative overflow-hidden rounded-[1.5rem] border border-ink/10 bg-lilac/55 p-5 sm:p-6">
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 size-28 rounded-full bg-white/50 blur-2xl"
            />
            <div className="relative">
              <span className="grid size-10 place-items-center rounded-xl bg-white/80">
                <Heart className="size-4" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-bold tracking-[-0.03em]">A friendly reminder</h2>
              <p className="mt-2 text-xs leading-relaxed text-ink/65">
                Your profile is how people first meet you here. A little warmth goes a long way —
                and you can always change it later.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
