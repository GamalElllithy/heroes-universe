import { useEffect, useState } from 'react';
import { useLang } from '@/i18n';
import type { DictKey } from '@/i18n/dict';
import { cn } from '@/utils/cn';

const SCENES: { n: string; key: DictKey }[] = [
  { n: '01', key: 'rail.s1' },
  { n: '02', key: 'rail.s2' },
  { n: '03', key: 'rail.s3' },
  { n: '04', key: 'rail.s4' },
  { n: '05', key: 'rail.s5' },
  { n: '06', key: 'rail.s6' },
  { n: '07', key: 'rail.s7' },
  { n: '08', key: 'rail.s8' }
];

/** Fixed scene index on the right edge. Reads as a film reel, and tells a reviewer where they are. */
export function SceneRail() {
  const { t } = useLang();
  const [active, setActive] = useState('01');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-scene]')) as HTMLElement[];
    if (!sections.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.getAttribute('data-scene') || '01');
      });
    }, { rootMargin: '-48% 0px -48% 0px' });
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (n: string) => {
    const el = document.getElementById(`scene-${n}`);
    if (el) window.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
  };

  return (
    <nav aria-label="Scenes" className="pointer-events-none fixed end-5 top-1/2 z-[60] hidden -translate-y-1/2 xl:block">
      <ul className="pointer-events-auto flex flex-col gap-3">
        {SCENES.map((s) => {
          const on = active === s.n;
          return (
            <li key={s.n} className="flex items-center justify-end gap-3">
              <span className={cn('font-ui text-[9px] uppercase tracking-[0.24em] transition-all duration-300',
                on ? 'text-ivory/70 opacity-100' : 'text-ivory/0 opacity-0')}>
                {t(s.key)}
              </span>
              <button
                onClick={() => go(s.n)}
                aria-label={`${t('s8.scene')} ${s.n} — ${t(s.key)}`}
                aria-current={on ? 'true' : undefined}
                className={cn('h-[2px] transition-all duration-300', on ? 'w-7 bg-herored' : 'w-3.5 bg-ivory/25 hover:bg-ivory/60')}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
