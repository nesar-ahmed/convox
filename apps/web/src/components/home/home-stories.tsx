import { Quote, Star } from 'lucide-react';

import { Avatar } from '@/components/ui/avatar';
import { Container } from '@/components/ui/container';

const stories = [
  {
    quote:
      'It feels less like another tool and more like the room where our best ideas happen. People actually enjoy showing up.',
    name: 'Maya Kim',
    role: 'Design lead, Northstar',
    tone: 'lilac' as const,
    accent: 'bg-lilac/45',
  },
  {
    quote:
      'We are a small team spread across three cities. Convox makes the distance feel like a detail, not a problem.',
    name: 'Theo Hart',
    role: 'Founder, Field Notes',
    tone: 'sky' as const,
    accent: 'bg-sky/45',
  },
  {
    quote:
      'The little things are what sold me: friendly profiles, calm notifications, and a search that actually finds things.',
    name: 'Nia Brooks',
    role: 'Community builder',
    tone: 'peach' as const,
    accent: 'bg-peach/50',
  },
];

export function HomeStories() {
  return (
    <section id="stories" className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-muted">
            Kind words
          </p>
          <h2 className="mt-4 text-balance text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
            Good teams, good stories.
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-muted">
            A few notes from people who made Convox their own. No scripts, no stage — just the way
            they talk about their week.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {stories.map((story) => (
            <figure
              key={story.name}
              className="relative flex flex-col overflow-hidden rounded-[1.6rem] border border-ink/10 bg-panel p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(23,22,16,0.4)] sm:p-7"
            >
              <div
                aria-hidden="true"
                className={`absolute -right-10 -top-10 size-28 rounded-full ${story.accent} blur-2xl`}
              />
              <div className="relative flex items-center justify-between">
                <Quote className="size-6 text-ink/25" aria-hidden="true" />
                <div className="flex gap-0.5 text-ink" aria-label="Five out of five stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="size-3 fill-current" aria-hidden="true" />
                  ))}
                </div>
              </div>

              <blockquote className="relative mt-5 flex-1 text-pretty text-[0.95rem] leading-relaxed text-ink/80">
                “{story.quote}”
              </blockquote>

              <figcaption className="relative mt-7 flex items-center gap-3 border-t border-ink/10 pt-5">
                <Avatar name={story.name} tone={story.tone} size="md" />
                <div>
                  <p className="text-sm font-bold tracking-[-0.01em]">{story.name}</p>
                  <p className="text-xs text-muted">{story.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
