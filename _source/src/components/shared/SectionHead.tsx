import type { ReactNode } from 'react';
import { Reveal } from '@/components/animations/Reveal';
import { cn } from '@/utils/cn';

export function SectionHead({
  eyebrow, title, sub, align = 'start', children, className
}: { eyebrow: string; title: string; sub?: string; align?: 'start' | 'center'; children?: ReactNode; className?: string }) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <Reveal>
        <p className={cn('eyebrow', align === 'center' && 'justify-center')}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="display title-lg mt-5 text-ivory">{title}</h2>
      </Reveal>
      {sub && (
        <Reveal delay={140}>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ivory/55 md:text-base">{sub}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
