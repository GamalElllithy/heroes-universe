import { useEffect, useRef, useState } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Localized } from '@/types';
import { useLang } from '@/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/** The room, shot by shot. No frames carrying another brand's signage. */
const FRAMES: { src: string; caption: Localized }[] = [
  { src: '/images/space/g-barista.webp', caption: { ar: 'محطة القهوة', en: 'The coffee station' } },
  { src: '/images/space/g-table.webp', caption: { ar: 'طاولة جاهزة', en: 'A table, set' } },
  { src: '/images/space/g-coffee.webp', caption: { ar: 'كوباية الصبح', en: 'The morning cup' } },
  { src: '/images/food/p-heroes-cut.webp', caption: { ar: 'القطعة التوقيع', en: 'The signature cut' } },
  { src: '/images/food/p-sentinel-platter.webp', caption: { ar: 'طبق للمشاركة', en: 'A plate for the table' } }
];

/** SCENE 06 — THE EXPERIENCE. The room, in a composed frame rather than a grid. */
export function ExperienceScene() {
  const { t, L } = useLang();
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (reduced) return;
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.js-x-par').forEach((img) => {
        gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: img.closest('figure') as Element, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });
      gsap.fromTo('.js-x-rise', { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: '.js-x-grid', start: 'top 86%' }
      });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % FRAMES.length));
      if (e.key === 'ArrowLeft') setOpen((i) => (i === null ? i : (i - 1 + FRAMES.length) % FRAMES.length));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const frame = (i: number, cls: string) => {
    const shot = FRAMES[i];
    if (!shot) return null;
    return (
      <figure key={shot.src} className={`js-x-rise group relative overflow-hidden rounded-[22px] border border-ivory/10 ${cls}`}>
        <button onClick={() => setOpen(i)} className="block h-full w-full" aria-label={L(shot.caption)}>
          <img src={shot.src} alt={L(shot.caption)} loading="lazy"
            className="js-x-par h-[112%] w-full scale-105 object-cover transition duration-700 group-hover:scale-110" />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4 font-ui text-[10px] uppercase tracking-[0.22em] text-ivory/80">
            {L(shot.caption)}
            <span className="h-1.5 w-1.5 rounded-full bg-herored opacity-0 transition group-hover:opacity-100" />
          </figcaption>
        </button>
      </figure>
    );
  };

  return (
    <section id="scene-06" data-scene="06" ref={root} className="relative overflow-hidden border-t border-ivory/10 bg-ink py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(39,136,232,.10),transparent_55%)]" />
      <div className="shell relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="scene-tag"><b>06</b> {t('rail.s6')}</p>
            <h2 className="display kicker-lg mt-5 text-ivory">{t('s6.title')}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/50 md:text-base">{t('s6.sub')}</p>
          </div>
          <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-ivory/30">{t('s6.hint')}</p>
        </div>

        <div className="js-x-grid mt-12 grid gap-4 md:grid-cols-12">
          {frame(0, 'md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto md:h-[520px]')}
          {frame(1, 'md:col-span-5 aspect-[4/3] md:h-[252px]')}
          {frame(2, 'md:col-span-5 aspect-[4/3] md:h-[252px]')}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {frame(3, 'aspect-[16/10]')}
          {frame(4, 'aspect-[16/10]')}
        </div>
      </div>

      {open !== null && FRAMES[open] && (
        <div className="fixed inset-0 z-[95] flex flex-col bg-ink/95 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between px-5 py-4">
            <p className="font-ui text-[10px] uppercase tracking-[0.28em] text-ivory/60">
              {String(open + 1).padStart(2, '0')} / {String(FRAMES.length).padStart(2, '0')} · {L(FRAMES[open].caption)}
            </p>
            <button onClick={() => setOpen(null)} className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory" aria-label={t('a11y.close')}>
              <X size={18} />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-8">
            <button onClick={() => setOpen((i) => (i === null ? i : (i - 1 + FRAMES.length) % FRAMES.length))}
              className="absolute start-3 grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory/80 hover:text-ivory" aria-label={t('universe.prev')}>
              <ArrowLeft size={18} className="rtl:-scale-x-100" />
            </button>
            <img src={FRAMES[open].src} alt={L(FRAMES[open].caption)} className="max-h-[78svh] w-auto max-w-full rounded-xl object-contain" />
            <button onClick={() => setOpen((i) => (i === null ? i : (i + 1) % FRAMES.length))}
              className="absolute end-3 grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory/80 hover:text-ivory" aria-label={t('universe.next')}>
              <ArrowRight size={18} className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
