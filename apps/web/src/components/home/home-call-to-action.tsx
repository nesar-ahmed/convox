import { ArrowRight } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button-link';
import { Container } from '@/components/ui/container';

export function HomeCallToAction() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-acid px-6 py-10 text-ink sm:px-10 sm:py-14 lg:px-14">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,#171610_1px,transparent_0)] [background-size:22px_22px]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 size-64 rounded-full bg-white/40 blur-2xl"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink/55">
                Your corner is ready
              </p>
              <h2 className="mt-4 max-w-2xl text-balance text-4xl font-bold leading-[1.02] tracking-[-0.05em] sm:text-5xl">
                There is a conversation
                <br />
                waiting for you.
              </h2>
              <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-ink/65">
                Bring the people you like working with, make a little room for good ideas, and see
                where the week takes you.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/register" size="lg">
                Create your account
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/login" variant="secondary" size="lg">
                Sign in instead
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
