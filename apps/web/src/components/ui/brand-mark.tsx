import { cn } from '@/lib/utils';

export function BrandMark({
  className,
  variant = 'dark',
}: {
  className?: string;
  variant?: 'dark' | 'light';
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative grid size-9 place-items-center overflow-hidden rounded-[0.7rem]',
        variant === 'light' ? 'bg-canvas text-ink' : 'bg-ink text-canvas',
        className,
      )}
    >
      <span className="text-base font-black leading-none tracking-[-0.08em]">C</span>
      <span
        className={cn(
          'absolute right-1.5 top-1.5 size-1.5 rounded-full',
          variant === 'light' ? 'bg-ink' : 'bg-acid',
        )}
      />
    </span>
  );
}
