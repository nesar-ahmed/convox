import { BellRing, HeartHandshake, MessageCircle, Palette, Search, UsersRound } from 'lucide-react';

import { Container } from '@/components/ui/container';

const features = [
  {
    icon: MessageCircle,
    title: 'One home for every conversation',
    description:
      'Everyday chats, bright ideas, and the small updates in between all live somewhere easy to find.',
    tone: 'bg-acid',
  },
  {
    icon: UsersRound,
    title: 'Your people, close by',
    description:
      'See who is around, what they are working on, and how to reach them without hunting through old messages.',
    tone: 'bg-lilac',
  },
  {
    icon: Search,
    title: 'Find the thread fast',
    description:
      'A thoughtful search that helps you get back to the right conversation in seconds, not minutes.',
    tone: 'bg-sky',
  },
  {
    icon: Palette,
    title: 'A space that feels like you',
    description:
      'Friendly colours, personal profiles, and room to make your corner of Convox feel unmistakably yours.',
    tone: 'bg-peach',
  },
  {
    icon: BellRing,
    title: 'The right things, at the right time',
    description:
      'Gentle updates keep you in the loop without turning your day into a wall of noise.',
    tone: 'bg-[#ffd7e2]',
  },
  {
    icon: HeartHandshake,
    title: 'Built for real teamwork',
    description:
      'Clear roles, shared spaces, and kind defaults help everyone feel welcome from day one.',
    tone: 'bg-[#d7ebd6]',
  },
];

export function HomeFeatures() {
  return (
    <section id="features" className="border-t border-ink/10 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-muted">
              Why people stay
            </p>
            <h2 className="mt-4 text-balance text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
              Everything you need to feel close, even when you are apart.
            </h2>
          </div>
          <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted">
            Convox is designed around people, not processes. That means less time managing the tool
            and more time doing the work you actually enjoy.
          </p>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group relative flex min-h-[15rem] flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-panel p-6 transition duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_24px_50px_-30px_rgba(23,22,16,0.45)]"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`grid size-10 place-items-center rounded-xl ${feature.tone} text-ink`}
                  >
                    <Icon className="size-[1.1rem]" aria-hidden="true" />
                  </span>
                  <span className="text-[0.6rem] font-semibold tracking-[0.14em] text-muted/60">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-[-0.03em]">{feature.title}</h3>
                <p className="mt-2.5 text-pretty text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
