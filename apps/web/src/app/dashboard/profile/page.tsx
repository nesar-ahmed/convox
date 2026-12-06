'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BriefcaseBusiness,
  Check,
  Globe2,
  Heart,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  Palette,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { AVATAR_TONES, type AvatarTone } from '@convox/shared';

import { Avatar, avatarToneClasses, initialsFor } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth/auth-provider';
import { FormMessage, TextField } from '@/features/auth/components/form-field';
import { formatMonthYear, friendlyWebsite } from '@/features/profile/format';
import { accessRoleLabel } from '@/features/workspace/format';
import { useWorkspaces } from '@/features/workspace/workspace-provider';
import { cn } from '@/lib/utils';

interface ProfileForm {
  name: string;
  headline: string;
  jobTitle: string;
  bio: string;
  location: string;
  website: string;
  avatarTone: AvatarTone;
}

const inputClass =
  'h-12 w-full rounded-xl border border-ink/15 bg-white/80 px-4 text-sm text-ink shadow-[0_1px_0_rgba(23,22,16,0.04)] outline-none transition placeholder:text-muted/60 focus:border-ink/35 focus:bg-white focus:ring-4 focus:ring-acid/35 disabled:cursor-not-allowed disabled:opacity-60';

export default function ProfilePage() {
  const { user, updateProfile, changePassword } = useAuth();
  const { activeWorkspace, updateJobTitle } = useWorkspaces();

  const [form, setForm] = useState<ProfileForm>(() => ({
    name: user?.name ?? '',
    headline: user?.headline ?? '',
    jobTitle: activeWorkspace?.jobTitle ?? '',
    bio: user?.bio ?? '',
    location: user?.location ?? '',
    website: user?.website ?? '',
    avatarTone: user?.avatarTone ?? 'acid',
  }));
  const [saving, setSaving] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSaved, setPasswordSaved] = useState<string | null>(null);

  if (!user) {
    return null;
  }

  function updateField<K extends keyof ProfileForm>(key: K, value: ProfileForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setProfileSaved(null);
  }

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProfileError(null);
    setProfileSaved(null);

    if (form.name.trim().length < 2) {
      setProfileError('Please tell us your name, even just a first name.');
      return;
    }

    setSaving(true);

    try {
      await updateProfile({
        name: form.name.trim(),
        headline: form.headline.trim() || null,
        bio: form.bio.trim() || null,
        location: form.location.trim() || null,
        website: form.website.trim() || null,
        avatarTone: form.avatarTone,
      });

      if (activeWorkspace) {
        const jobTitle = form.jobTitle.trim() || null;

        if (jobTitle !== activeWorkspace.jobTitle) {
          await updateJobTitle(jobTitle);
        }
      }

      setProfileSaved('Your profile is looking lovely. All changes are saved.');
    } catch (cause) {
      setProfileError(
        cause instanceof Error
          ? cause.message
          : 'We could not save your changes right now. Please try again.',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handlePasswordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPasswordError(null);
    setPasswordSaved(null);

    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError('Your new password needs at least 8 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('These two new passwords do not match yet.');
      return;
    }

    setPasswordSaving(true);

    try {
      await changePassword(currentPassword, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setPasswordSaved('Your password has been changed. Keep it somewhere safe.');
    } catch (cause) {
      setPasswordError(
        cause instanceof Error
          ? cause.message
          : 'We could not change your password right now. Please try again.',
      );
    } finally {
      setPasswordSaving(false);
    }
  }

  const previewName = form.name.trim() || user.name;
  const previewHeadline = form.headline.trim();

  return (
    <div className="mx-auto max-w-6xl">
      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to overview
        </Link>
        <h1 className="mt-3 text-balance text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
          Your profile
        </h1>
        <p className="mt-2 max-w-xl text-pretty text-sm leading-relaxed text-muted">
          This is how you appear to the people in your space. Add the details that feel like you —
          you can change them whenever you like.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <aside className="lg:sticky lg:top-6">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-panel">
            <div
              aria-hidden="true"
              className={cn('h-24 w-full', avatarToneClasses[form.avatarTone])}
            />
            <div
              aria-hidden="true"
              className="absolute left-5 top-16 size-20 rounded-full bg-white/40 blur-xl"
            />

            <div className="relative px-5 pb-5">
              <div className="-mt-12">
                <Avatar
                  name={previewName}
                  tone={form.avatarTone}
                  size="xl"
                  className="ring-4 ring-panel"
                />
              </div>

              <h2 className="mt-4 text-2xl font-bold tracking-[-0.04em]">{previewName}</h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeWorkspace ? (
                  <span className="inline-flex rounded-full border border-ink/10 bg-canvas/60 px-2.5 py-1 text-[0.62rem] font-semibold text-muted">
                    {accessRoleLabel(activeWorkspace.accessRole)}
                  </span>
                ) : null}
                {form.jobTitle.trim() ? (
                  <span className="inline-flex rounded-full bg-lilac/60 px-2.5 py-1 text-[0.62rem] font-semibold text-ink">
                    {form.jobTitle.trim()}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 min-h-[1.25rem] text-sm leading-relaxed text-muted">
                {previewHeadline || 'A short headline will appear here.'}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-canvas/60 px-2.5 py-1 text-[0.68rem] text-muted">
                  <Mail className="size-3" aria-hidden="true" />
                  {user.email}
                </span>
                {form.location.trim() ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-canvas/60 px-2.5 py-1 text-[0.68rem] text-muted">
                    <MapPin className="size-3" aria-hidden="true" />
                    {form.location.trim()}
                  </span>
                ) : null}
              </div>

              {form.website.trim() ? (
                <a
                  href={form.website.trim()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink underline decoration-acid decoration-2 underline-offset-4"
                >
                  <Globe2 className="size-3.5" aria-hidden="true" />
                  {friendlyWebsite(form.website.trim())}
                </a>
              ) : null}

              <div className="mt-5 rounded-2xl border border-dashed border-ink/15 bg-canvas/50 p-4">
                <div className="flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  <Heart className="size-3.5" aria-hidden="true" />
                  Your little corner
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {form.bio.trim() ||
                    'Your bio will show up here. A sentence or two is plenty — think of it as a friendly hello.'}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4 text-[0.68rem] text-muted">
                <span>With us since</span>
                <span className="font-semibold text-ink">{formatMonthYear(user.joinedAt)}</span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-2xl border border-ink/10 bg-lilac/40 px-4 py-3 text-xs leading-relaxed text-ink/70">
            <Sparkles className="size-4 shrink-0" aria-hidden="true" />
            Your initials are {initialsFor(previewName)}. Short, simple, and easy to spot.
          </div>
        </aside>

        <div className="space-y-4">
          <form
            onSubmit={handleProfileSubmit}
            className="rounded-[1.75rem] border border-ink/10 bg-panel p-5 sm:p-6"
            noValidate
          >
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-xl bg-acid">
                <UserRound className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-bold tracking-[-0.03em]">The basics</h2>
                <p className="text-xs text-muted">The name and few words people see first.</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {profileError ? <FormMessage>{profileError}</FormMessage> : null}
              {profileSaved ? <FormMessage tone="success">{profileSaved}</FormMessage> : null}

              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="profile-name"
                  label="Your name"
                  icon={UserRound}
                  type="text"
                  autoComplete="name"
                  placeholder="Maya Kim"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  required
                />

                <TextField
                  id="profile-email"
                  label="Email address"
                  icon={Mail}
                  type="email"
                  value={user.email}
                  disabled
                  hint="Your email is private and cannot be changed just yet."
                />
              </div>

              <TextField
                id="profile-headline"
                label="Headline"
                icon={Sparkles}
                type="text"
                placeholder="Product designer, big-idea collector"
                maxLength={90}
                value={form.headline}
                onChange={(event) => updateField('headline', event.target.value)}
                hint={
                  <span className="flex items-center justify-between gap-3">
                    <span>A short line about what you love doing.</span>
                    <span className="shrink-0">{form.headline.length}/90</span>
                  </span>
                }
              />

              <TextField
                id="profile-job-title"
                label="Job title"
                icon={BriefcaseBusiness}
                type="text"
                placeholder="Project manager, developer, designer…"
                maxLength={80}
                value={form.jobTitle}
                onChange={(event) => updateField('jobTitle', event.target.value)}
                hint={
                  activeWorkspace
                    ? `Shown to people in ${activeWorkspace.name}.`
                    : 'Shown to people in your space.'
                }
              />
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-ink/10 pt-5">
              <span className="grid size-9 place-items-center rounded-xl bg-lilac">
                <Heart className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-bold tracking-[-0.03em]">About you</h2>
                <p className="text-xs text-muted">
                  The little details that make your profile yours.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="profile-bio"
                  className="mb-2 block text-sm font-semibold tracking-[-0.01em]"
                >
                  A short bio
                </label>
                <textarea
                  id="profile-bio"
                  rows={4}
                  maxLength={280}
                  value={form.bio}
                  onChange={(event) => updateField('bio', event.target.value)}
                  placeholder="I help teams turn big ideas into simple, friendly products. Outside work you will find me in the garden or lost in a good book."
                  className={cn(inputClass, 'h-auto min-h-28 resize-y py-3 leading-relaxed')}
                />
                <div className="mt-1.5 flex items-center justify-between gap-3 text-xs text-muted">
                  <span>A sentence or two is plenty.</span>
                  <span className="shrink-0">{form.bio.length}/280</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="profile-location"
                  label="Where you are"
                  icon={MapPin}
                  type="text"
                  placeholder="Lisbon, Portugal"
                  maxLength={80}
                  value={form.location}
                  onChange={(event) => updateField('location', event.target.value)}
                />

                <TextField
                  id="profile-website"
                  label="Your website"
                  icon={Globe2}
                  type="url"
                  inputMode="url"
                  placeholder="https://example.com"
                  maxLength={200}
                  value={form.website}
                  onChange={(event) => updateField('website', event.target.value)}
                  hint="Optional. Start with https://"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-ink/10 pt-5">
              <span className="grid size-9 place-items-center rounded-xl bg-sky">
                <Palette className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-bold tracking-[-0.03em]">Your colour</h2>
                <p className="text-xs text-muted">Pick the shade that feels most like you.</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {AVATAR_TONES.map((tone) => {
                const selected = form.avatarTone === tone;
                const label = tone.charAt(0).toUpperCase() + tone.slice(1);

                return (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => updateField('avatarTone', tone)}
                    aria-pressed={selected}
                    aria-label={`${label} colour`}
                    className={cn(
                      'relative grid size-11 place-items-center rounded-full border-2 transition',
                      avatarToneClasses[tone],
                      selected
                        ? 'scale-105 border-ink shadow-[0_0_0_4px_rgba(23,22,16,0.08)]'
                        : 'border-transparent hover:scale-105',
                    )}
                  >
                    {selected ? (
                      <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">Saved changes appear right away for everyone.</p>
              <Button type="submit" size="lg" loading={saving}>
                {saving ? 'Saving your details…' : 'Save my changes'}
              </Button>
            </div>
          </form>

          <form
            onSubmit={handlePasswordSubmit}
            className="rounded-[1.75rem] border border-ink/10 bg-panel p-5 sm:p-6"
            noValidate
          >
            <div className="flex items-center gap-2">
              <span className="grid size-9 place-items-center rounded-xl bg-peach">
                <KeyRound className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-lg font-bold tracking-[-0.03em]">Your password</h2>
                <p className="text-xs text-muted">A fresh password now and then is a kind idea.</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {passwordError ? <FormMessage>{passwordError}</FormMessage> : null}
              {passwordSaved ? <FormMessage tone="success">{passwordSaved}</FormMessage> : null}

              <div className="grid gap-4 sm:grid-cols-3">
                <TextField
                  id="current-password"
                  label="Current password"
                  icon={Lock}
                  type="password"
                  autoComplete="current-password"
                  placeholder="Your password"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  required
                />

                <TextField
                  id="new-password"
                  label="New password"
                  icon={Lock}
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  required
                />

                <TextField
                  id="confirm-new-password"
                  label="One more time"
                  icon={Lock}
                  type="password"
                  autoComplete="new-password"
                  placeholder="Repeat it"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                />
              </div>

              <div className="flex justify-end">
                <Button type="submit" variant="secondary" loading={passwordSaving}>
                  {passwordSaving ? 'Changing password…' : 'Change my password'}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
