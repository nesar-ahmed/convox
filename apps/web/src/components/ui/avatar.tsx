import type { AvatarTone } from '@convox/shared';

import { cn } from '@/lib/utils';

export const avatarToneClasses: Record<AvatarTone, string> = {
  acid: 'bg-acid text-ink',
  lilac: 'bg-lilac text-ink',
  sky: 'bg-sky text-ink',
  peach: 'bg-peach text-ink',
  rose: 'bg-[#ffd7e2] text-ink',
  sage: 'bg-[#d7ebd6] text-ink',
};

const sizes = {
  xs: 'size-7 text-[0.6rem]',
  sm: 'size-9 text-xs',
  md: 'size-11 text-sm',
  lg: 'size-16 text-xl',
  xl: 'size-24 text-3xl',
} as const;

export function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);

  if (parts.length === 0) {
    return '?';
  }

  return parts.map((part) => part[0]?.toUpperCase() ?? '').join('');
}

export function Avatar({
  name,
  tone,
  size = 'md',
  className,
}: {
  name: string;
  tone: AvatarTone;
  size?: keyof typeof sizes;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-grid shrink-0 place-items-center rounded-full font-bold tracking-[-0.03em]',
        sizes[size],
        avatarToneClasses[tone],
        className,
      )}
    >
      {initialsFor(name)}
    </span>
  );
}
