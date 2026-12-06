import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import { cn } from '@/lib/utils';

const inputClasses =
  'h-12 w-full rounded-xl border border-ink/15 bg-white/80 text-sm text-ink shadow-[0_1px_0_rgba(23,22,16,0.04)] outline-none transition placeholder:text-muted/60 focus:border-ink/35 focus:bg-white focus:ring-4 focus:ring-acid/35 disabled:cursor-not-allowed disabled:opacity-60';

export function TextField({
  id,
  label,
  icon: Icon,
  error,
  hint,
  trailing,
  className,
  ...props
}: ComponentPropsWithoutRef<'input'> & {
  id: string;
  label: string;
  icon: ElementType;
  error?: string;
  hint?: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold tracking-[-0.01em]">
        {label}
      </label>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted/70"
          aria-hidden="true"
        />
        <input
          id={id}
          className={cn(
            inputClasses,
            'pl-10',
            trailing ? 'pr-11' : 'pr-4',
            error && 'border-red-300 focus:border-red-400 focus:ring-red-100',
            className,
          )}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        {trailing ? (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">{trailing}</div>
        ) : null}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs leading-relaxed text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export function FormMessage({
  tone = 'error',
  children,
}: {
  tone?: 'error' | 'success';
  children: ReactNode;
}) {
  return (
    <div
      role="status"
      className={cn(
        'rounded-xl border px-4 py-3 text-sm font-medium',
        tone === 'error'
          ? 'border-red-200 bg-red-50 text-red-700'
          : 'border-emerald-200 bg-emerald-50 text-emerald-700',
      )}
    >
      {children}
    </div>
  );
}
