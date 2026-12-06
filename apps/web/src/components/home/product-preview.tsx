import type { ReactNode } from 'react';
import { Bell, Hash, Plus, Search, Send, SmilePlus } from 'lucide-react';

import { Avatar } from '@/components/ui/avatar';

const groups = [
  { name: 'Design studio', active: true, unread: false },
  { name: 'Weekend crew', active: false, unread: true },
  { name: 'Big ideas', active: false, unread: false },
  { name: 'The kitchen table', active: false, unread: false },
];

function Message({
  name,
  tone,
  time,
  children,
}: {
  name: string;
  tone: 'acid' | 'lilac' | 'sky' | 'peach';
  time: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-2.5">
      <Avatar name={name} tone={tone} size="xs" className="mt-0.5" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className="text-[0.7rem] font-bold tracking-[-0.01em]">{name}</span>
          <span className="text-[0.55rem] text-muted/70">{time}</span>
        </div>
        <p className="mt-1 text-[0.68rem] leading-relaxed text-ink/75">{children}</p>
      </div>
    </div>
  );
}

export function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div aria-hidden="true" className="absolute -inset-8 rounded-[3rem] bg-lilac/70 blur-3xl" />
      <div
        aria-hidden="true"
        className="absolute -right-5 top-16 size-24 rounded-full bg-acid/70 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[1.7rem] border border-ink/15 bg-panel shadow-[0_35px_90px_-35px_rgba(23,22,16,0.55)]">
        <div className="flex items-center justify-between border-b border-ink/10 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-1.5 rounded-full bg-peach" />
            <span className="size-1.5 rounded-full bg-acid" />
            <span className="size-1.5 rounded-full bg-sky" />
          </div>
          <div className="flex items-center gap-1.5 text-[0.6rem] font-medium text-muted">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />8 people here
          </div>
          <Bell className="size-3 text-muted/60" aria-hidden="true" />
        </div>

        <div className="grid min-h-[27rem] sm:grid-cols-[9.6rem_1fr]">
          <aside className="hidden flex-col border-r border-ink/10 bg-[#f8f6ef] p-2.5 sm:flex">
            <div className="mb-4 flex items-center gap-2 rounded-xl bg-ink p-2 text-canvas">
              <span className="grid size-6 shrink-0 place-items-center rounded-md bg-acid text-[0.62rem] font-black text-ink">
                N
              </span>
              <div className="min-w-0">
                <p className="truncate text-[0.62rem] font-bold">Northstar</p>
                <p className="truncate text-[0.48rem] text-canvas/50">our happy place</p>
              </div>
            </div>

            <p className="mb-1 px-2 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-muted/70">
              Your groups
            </p>
            <div className="space-y-0.5">
              {groups.map((group) => (
                <div
                  key={group.name}
                  className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[0.64rem] font-medium ${
                    group.active ? 'bg-ink text-canvas' : 'text-muted'
                  }`}
                >
                  <Hash
                    className={`size-3 ${group.active ? 'text-acid' : 'text-muted/70'}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{group.name}</span>
                  {group.unread ? <span className="ml-auto size-1.5 rounded-full bg-acid" /> : null}
                </div>
              ))}
            </div>

            <p className="mb-1 mt-5 px-2 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-muted/70">
              People
            </p>
            <div className="space-y-1">
              {[
                { name: 'Maya', tone: 'lilac' as const },
                { name: 'Theo', tone: 'sky' as const },
                { name: 'Nia', tone: 'peach' as const },
              ].map((person) => (
                <div
                  key={person.name}
                  className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[0.64rem] font-medium text-muted"
                >
                  <Avatar
                    name={person.name}
                    tone={person.tone}
                    size="xs"
                    className="size-4 text-[0.42rem]"
                  />
                  {person.name}
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-2 rounded-lg border border-ink/10 bg-white/60 p-2">
              <Avatar name="You" tone="acid" size="xs" className="size-5 text-[0.45rem]" />
              <div className="min-w-0">
                <p className="truncate text-[0.58rem] font-bold">You</p>
                <p className="text-[0.48rem] text-emerald-600">here and happy</p>
              </div>
            </div>
          </aside>

          <div className="flex min-h-[27rem] flex-col">
            <div className="flex items-center gap-2 border-b border-ink/10 px-3.5 py-3">
              <Hash className="size-3.5 text-muted" aria-hidden="true" />
              <span className="text-[0.72rem] font-bold">design studio</span>
              <span className="hidden text-[0.55rem] text-muted/70 sm:inline">
                good work, good people
              </span>
              <div className="ml-auto flex -space-x-1.5">
                <Avatar
                  name="Maya Kim"
                  tone="lilac"
                  size="xs"
                  className="size-5 border-2 border-panel text-[0.4rem]"
                />
                <Avatar
                  name="Theo Hart"
                  tone="sky"
                  size="xs"
                  className="size-5 border-2 border-panel text-[0.4rem]"
                />
                <span className="grid size-5 place-items-center rounded-full border-2 border-panel bg-ink text-[0.42rem] font-bold text-canvas">
                  +5
                </span>
              </div>
              <Search className="ml-1 size-3 text-muted/60" aria-hidden="true" />
            </div>

            <div className="flex-1 space-y-4 px-3.5 py-4">
              <div className="flex items-center gap-2 text-[0.5rem] font-semibold uppercase tracking-[0.14em] text-muted/60">
                <span className="h-px flex-1 bg-ink/10" />
                Today
                <span className="h-px flex-1 bg-ink/10" />
              </div>

              <Message name="Maya Kim" tone="lilac" time="10:42">
                Morning, everyone. I put the new welcome ideas in one place — take a look when you
                have a quiet minute.
              </Message>

              <Message name="Theo Hart" tone="sky" time="10:44">
                These feel warm and human. The little note at the top is my favourite part.
              </Message>

              <div className="flex flex-wrap gap-1.5 pl-8">
                <span className="rounded-full border border-ink/10 bg-white px-2 py-0.5 text-[0.54rem]">
                  💛 4
                </span>
                <span className="rounded-full border border-ink/10 bg-white px-2 py-0.5 text-[0.54rem]">
                  🎉 2
                </span>
                <span className="rounded-full border border-ink/10 bg-white px-2 py-0.5 text-[0.54rem]">
                  +1
                </span>
              </div>

              <Message name="Nia Brooks" tone="peach" time="10:47">
                I&apos;ll add a few photos from last week&apos;s gathering. The energy in that room
                was too good not to share.
              </Message>
            </div>

            <div className="mx-3 mb-3 flex items-center gap-2 rounded-xl border border-ink/10 bg-white px-3 py-2.5">
              <Plus className="size-3.5 text-muted" aria-hidden="true" />
              <span className="truncate text-[0.64rem] text-muted">Say something kind…</span>
              <SmilePlus className="ml-auto size-3.5 text-muted" aria-hidden="true" />
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-ink text-canvas">
                <Send className="size-3" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-full border border-ink/10 bg-panel px-3 py-2 shadow-lg sm:-left-6">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
        </span>
        <span className="text-[0.62rem] font-bold">A lively little corner</span>
        <span className="text-[0.55rem] text-muted">8 online</span>
      </div>

      <div className="absolute -right-3 -top-4 hidden items-center gap-1.5 rounded-full border border-ink/10 bg-panel px-3 py-1.5 shadow-lg sm:flex">
        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-muted">
          Today&apos;s plan shared
        </span>
      </div>
    </div>
  );
}
