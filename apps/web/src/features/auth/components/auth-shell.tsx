import Link from 'next/link';
import { ArrowLeft, Check, MessageCircle, Sparkles } from 'lucide-react';

import { BrandMark } from '@/components/ui/brand-mark';

const highlights = [
  'One calm home for every conversation',
  'Profiles that feel personal, not corporate',
  'A dashboard that keeps the important things close',
];

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[1.02fr_0.98fr]">
      <aside className="relative hidden overflow-hidden bg-ink p-10 text-canvas lg:flex lg:flex-col xl:p-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:44px_44px]"
        />
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/3 size-80 rounded-full bg-lilac/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-20 bottom-0 size-72 rounded-full bg-acid/25 blur-3xl"
        />

        <div className="relative flex items-center gap-2.5">
          <BrandMark variant="light" />
          <span className="text-lg font-bold tracking-[-0.04em]">convox</span>
        </div>

        <div className="relative my-auto max-w-lg py-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-canvas/70">
            <Sparkles className="size-3 text-acid" aria-hidden="true" />
            Made for people who make things together
          </span>

          <h1 className="mt-7 text-balance text-5xl font-bold leading-[0.98] tracking-[-0.055em] xl:text-6xl">
            Good things
            <br />
            happen when
            <br />
            people <span className="font-serif font-normal italic text-acid">talk.</span>
          </h1>

          <p className="mt-6 max-w-md text-pretty text-sm leading-relaxed text-canvas/60">
            A warm, simple place for your team&apos;s ideas, everyday chats, and the little moments
            that move work forward.
          </p>

          <ul className="mt-9 space-y-3.5">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-canvas/75">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-acid text-ink">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
            <div className="flex items-center gap-2 text-acid">
              <MessageCircle className="size-4" aria-hidden="true" />
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.16em]">
                A note from a happy team
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-canvas/75">
              “It feels less like another tool and more like the room where our best ideas happen.”
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-lilac text-xs font-bold text-ink">
                MK
              </span>
              <div>
                <p className="text-xs font-semibold">Maya Kim</p>
                <p className="text-[0.7rem] text-canvas/45">Design lead, Northstar</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col px-5 py-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 lg:invisible">
            <BrandMark />
            <span className="text-lg font-bold tracking-[-0.04em]">convox</span>
          </Link>

          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-muted transition-colors hover:bg-ink/5 hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to home
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-10 sm:py-14">
          <div className="w-full max-w-[27rem]">{children}</div>
        </div>

        <p className="text-center text-[0.68rem] text-muted/70">
          © 2026 Convox · Made for people who make things together
        </p>
      </main>
    </div>
  );
}
