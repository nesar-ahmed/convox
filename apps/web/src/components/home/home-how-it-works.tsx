import Link from 'next/link';
import { ArrowRight, Heart, MessageCircle, UserPlus } from 'lucide-react';

import { Container } from '@/components/ui/container';

const steps = [
  {
    icon: Heart,
    title: 'Make it yours',
    description:
      'Create your account and add the little details that make your profile feel like you.',
  },
  {
    icon: UserPlus,
    title: 'Bring your people',
    description:
      'Invite the teammates, collaborators, or friends you want beside you. Everyone gets a warm welcome.',
  },
  {
    icon: MessageCircle,
    title: 'Start talking',
    description:
      'Share an idea, ask a question, or simply say good morning. The rest tends to take care of itself.',
  },
];

export function HomeHowItWorks() {
  return (
    <section id="how-it-works" className="py-8 sm:py-12">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-5 py-10 text-canvas sm:px-9 sm:py-12 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px]"
          />
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 size-72 rounded-full bg-acid/20 blur-3xl"
          />

          <div className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-canvas/65">
                A gentle beginning
              </span>
              <h2 className="mt-6 text-balance text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
                Three small steps.
                <br />
                One good habit.
              </h2>
              <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-canvas/55">
                You do not need a long setup, a manual, or a meeting about the meeting. Just make a
                space, invite someone, and say hello.
              </p>

              <Link
                href="/register"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-acid px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#d0f75a]"
              >
                Make your space
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-3">
              {steps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:bg-white/[0.07] sm:p-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-acid text-ink">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-acid">
                          Step {index + 1}
                        </span>
                      </div>
                      <h3 className="mt-1 text-lg font-bold tracking-[-0.02em]">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-canvas/55">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
