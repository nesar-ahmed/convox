import type { UserProfile } from '@convox/shared';

export interface ProfileCheck {
  label: string;
  description: string;
  done: boolean;
}

export function profileChecks(user: UserProfile): ProfileCheck[] {
  return [
    {
      label: 'Add a headline',
      description: 'A short line about what you love doing.',
      done: Boolean(user.headline),
    },
    {
      label: 'Write a short bio',
      description: 'A sentence or two so people can get to know you.',
      done: Boolean(user.bio),
    },
    {
      label: 'Share where you are',
      description: 'A city or a favourite corner of the world.',
      done: Boolean(user.location),
    },
    {
      label: 'Add a website',
      description: 'Somewhere people can see more of your work.',
      done: Boolean(user.website),
    },
  ];
}

export function profileCompletion(user: UserProfile): number {
  const checks = profileChecks(user);
  const completed = checks.filter((check) => check.done).length;
  const total = checks.length + 2;

  return Math.round(((completed + 2) / total) * 100);
}

export function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

export function formatMonthYear(value: string): string {
  return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(new Date(value));
}

export function formatRelative(value: string): string {
  const then = new Date(value).getTime();
  const now = Date.now();
  const days = Math.floor((now - then) / 86_400_000);

  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;

  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(value));
}

export function friendlyWebsite(value: string): string {
  return value.replace(/^https?:\/\//, '').replace(/\/$/, '');
}
