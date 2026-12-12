import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useLang } from '@/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const KEY = 'heroes-intro-seen';
const LETTERS = ['H', 'E', 'R', 'O', 'E', 'S'];

/**
 * SCENE 01 — THE ARRIVAL.
 * A red line crosses the frame, folds into the HEROES mark, the wordmark sets,
 * then the curtain opens on the city. Short, skippable, once per session.
 */
export function CinematicIntro() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const close = () => {
    setVisible(false);
    try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const skip = params.has('skipintro') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === '1'; } catch { /* private mode */ }
    if (skip || seen) {
      try { sessionStorage.setItem(KEY, '1'); } catch { /* private mode */ }
      return;
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: close });
      /* Same choreography, tighter clock: the curtain is open in under three
         seconds instead of four and a half. */
      tl.fromTo('.js-in-line', { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'power2.inOut' })
        .to('.js-in-line', { opacity: 0, duration: 0.2, ease: 'power1.out' }, '+=0.02')
        .fromTo('.js-in-draw', { strokeDashoffset: 620 }, { strokeDashoffset: 0, duration: 0.75, stagger: 0.06, ease: 'power2.inOut' }, '-=0.12')
        .fromTo('.js-in-letter', { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.035 }, '-=0.42')
        .fromTo('.js-in-tag', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35 }, '-=0.15')
        .to('.js-in-stage', { opacity: 0, duration: 0.3 }, '+=0.25')
        .to('.js-in-top', { scaleY: 0, duration: 0.6, ease: 'power4.inOut' }, '-=0.1')
        .to('.js-in-bot', { scaleY: 0, duration: 0.6, ease: 'power4.inOut' }, '<');
      return () => tl.kill();
    }, el);

    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Enter') close(); };
    document.addEventListener('keydown', onKey);
    return () => { ctx.revert(); document.removeEventListener('keydown', onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible || reduced) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[120]" role="dialog" aria-label="HEROES">
      <div className="js-in-top absolute inset-x-0 top-0 h-1/2 origin-top bg-ink" />
      <div className="js-in-bot absolute inset-x-0 bottom-0 h-1/2 origin-bottom bg-ink" />

      <div className="js-in-stage absolute inset-0 grid place-items-center">
        <div aria-hidden className="js-in-line absolute left-1/2 top-1/2 h-px w-[52vw] -translate-x-1/2 -translate-y-1/2 origin-left bg-herored" />

        <div className="relative flex flex-col items-center">
          <svg viewBox="0 0 220 220" className="h-24 w-24 md:h-28 md:w-28" aria-hidden>
            <defs>
              <linearGradient id="in-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#E53935" />
                <stop offset="1" stopColor="#2788E8" />
              </linearGradient>
            </defs>
            <circle className="js-in-draw" cx="110" cy="110" r="96" fill="none" stroke="url(#in-ring)" strokeWidth="2.5"
              strokeDasharray="620" strokeDashoffset="620" transform="rotate(-90 110 110)" />
            <path className="js-in-draw" d="M84 68 V152" fill="none" stroke="#F4F0E8" strokeWidth="7" strokeLinecap="square"
              strokeDasharray="620" strokeDashoffset="620" />
            <path className="js-in-draw" d="M136 68 V152" fill="none" stroke="#F4F0E8" strokeWidth="7" strokeLinecap="square"
              strokeDasharray="620" strokeDashoffset="620" />
            <path className="js-in-draw" d="M84 110 H136" fill="none" stroke="#F4F0E8" strokeWidth="7" strokeLinecap="square"
              strokeDasharray="620" strokeDashoffset="620" />
            <path className="js-in-draw" d="M52 176 L168 44" fill="none" stroke="#E53935" strokeWidth="3"
              strokeDasharray="620" strokeDashoffset="620" />
          </svg>

          <div dir="ltr" className="mt-7 flex overflow-hidden">
            {LETTERS.map((l, i) => (
              <span key={`${l}-${i}`} className="js-in-letter inline-block font-display text-[34px] leading-none tracking-[0.26em] text-ivory md:text-[44px]">
                {l}
              </span>
            ))}
          </div>

          <p className="js-in-tag mt-4 font-ui text-[9px] uppercase tracking-[0.42em] text-ivory/40 md:text-[10px]">
            {t('intro.tag')}
          </p>
        </div>
      </div>

      <button
        onClick={close}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 font-ui text-[10px] uppercase tracking-[0.32em] text-ivory/40 transition hover:text-ivory"
      >
        {t('intro.skip')}
      </button>
    </div>
  );
}
