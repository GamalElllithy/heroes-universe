import { cn } from '@/utils/cn';

/** Comic-panel corner marks. Purely decorative. */
export function Ticks({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('pointer-events-none absolute inset-3 z-10', className)}>
      <span className="absolute start-0 top-0 h-4 w-4 border-s border-t border-current opacity-40" />
      <span className="absolute end-0 top-0 h-4 w-4 border-e border-t border-current opacity-40" />
      <span className="absolute bottom-0 start-0 h-4 w-4 border-b border-s border-current opacity-40" />
      <span className="absolute bottom-0 end-0 h-4 w-4 border-b border-e border-current opacity-40" />
    </span>
  );
}
