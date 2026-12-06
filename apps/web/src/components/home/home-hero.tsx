import Link from 'next/link';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

import { Avatar } from '@/components/ui/avatar';
import { ButtonLink } from '@/components/ui/button-link';
import { Container } from '@/components/ui/container';
import { ProductPreview } from './product-preview';

const proof = [
  { name: 'Maya Kim', tone: 'lilac' as const },
  { name: 'Theo Hart', tone: 'sky' as const },
  { name: 'Nia Brooks', tone: 'peach' as const },
  { name: 'Sam Lee', tone: 'rose' as const },
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-[32rem] w-[72rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.9),transparent_70%)]"
      />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-panel/80 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted backdrop-blur">
              <Sparkles className="size-3 text-ink" aria-hidden="true" />
              Now open for everyone
            </span>

            <h1 className="mt-7 text-balance text-[clamp(2.6rem,13vw,3.4rem)] font-bold leading-[0.94] tracking-[-0.065em] sm:text-[clamp(3.4rem,7.4vw,6rem)]">
              A calmer place
              <br className="hidden sm:block" /> to talk, plan,
              <br />
              and{' '}
              <span className="font-serif font-normal italic tracking-[-0.04em] underline decoration-acid decoration-[0.16em] underline-offset-[0.08em]">
                grow.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Convox brings your conversations, your people, and your best ideas into one warm,
              simple space — so everyone knows what is happening and what comes next.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/register" size="lg">
                Start for free
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/login" variant="secondary" size="lg">
                I already have an account
              </ButtonLink>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.72rem] font-medium text-muted">
              {['Free to start', 'No credit card', 'Set up in a minute'].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <span className="grid size-4 place-items-center rounded-full bg-acid text-ink">
                    <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-11 flex flex-wrap items-center gap-4 border-t border-ink/10 pt-6">
              <div className="flex -space-x-2">
                {proof.map((person) => (
                  <Avatar
                    key={person.name}
                    name={person.name}
                    tone={person.tone}
                    size="sm"
                    className="border-2 border-canvas"
                  />
                ))}
                <span className="grid size-9 place-items-center rounded-full border-2 border-canvas bg-ink text-[0.58rem] font-bold text-canvas">
                  +2k
                </span>
              </div>
              <p className="max-w-[16rem] text-xs leading-relaxed text-muted">
                <span className="font-semibold text-ink">Loved by small teams</span> and big
                dreamers in equal measure.
              </p>
            </div>

            <p className="mt-6 text-xs text-muted">
              Already curious?{' '}
              <Link
                href="/register"
                className="font-semibold text-ink underline decoration-acid decoration-2 underline-offset-4"
              >
                Make your space
              </Link>{' '}
              and invite someone you like working with.
            </p>
          </div>

          <div className="lg:pl-4">
            <ProductPreview />
          </div>
        </div>
      </Container>
    </section>
  );
}
