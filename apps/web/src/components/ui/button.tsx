import type { ComponentPropsWithoutRef } from 'react';
import { LoaderCircle } from 'lucide-react';

import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'acid';
type ButtonSize = 'sm' | 'md' | 'lg';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-canvas hover:bg-ink/90',
  secondary: 'border border-ink/15 bg-panel text-ink hover:border-ink/30 hover:bg-white',
  ghost: 'text-ink hover:bg-ink/5',
  acid: 'bg-acid text-ink hover:bg-[#d0f75a]',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 gap-1.5 rounded-full px-4 text-xs',
  md: 'h-11 gap-2 rounded-full px-5 text-sm',
  lg: 'h-12 gap-2 rounded-full px-6 text-sm',
};

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        sizes[size],
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}
