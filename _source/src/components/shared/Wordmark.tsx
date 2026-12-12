import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

/** HEROES wordmark. The O is a portal / energy core. */
export function Wordmark({ className, size = 'md' }: { className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const scale = size === 'lg' ? 'text-[42px]' : size === 'sm' ? 'text-[20px]' : 'text-[26px]';
  return (
    <span dir="ltr" className={cn('inline-flex items-baseline font-display leading-none tracking-[0.16em] text-ivory', scale, className)}>
      HER
      <span className="relative mx-[0.06em] inline-block align-baseline" aria-hidden>
        <svg viewBox="0 0 40 40" className="inline-block h-[0.92em] w-[0.92em] translate-y-[0.06em]">
          <defs>
            <linearGradient id="wm-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E53935" />
              <stop offset="1" stopColor="#2788E8" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="15.5" fill="none" stroke="url(#wm-ring)" strokeWidth="5" />
          <circle cx="20" cy="20" r="5.4" fill="#F4F0E8" />
          <circle cx="20" cy="20" r="9.6" fill="none" stroke="#F4F0E8" strokeOpacity=".35" strokeWidth="1.4" />
        </svg>
      </span>
      ES
      <span className="sr-only">HEROES</span>
    </span>
  );
}

export function BrandLink({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn('inline-flex items-center', className)} aria-label="HEROES">
      <Wordmark />
    </Link>
  );
}
