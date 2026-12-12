import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '@/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to('.js-far', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.from('.js-hero-line', { yPercent: 110, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out', delay: 0.15 });
      gsap.from('.js-hero-fade', { y: 16, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power2.out', delay: 0.5 });
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !inner.current) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const mx = (e.clientX - r.left) / r.width - 0.5;
    const my = (e.clientY - r.top) / r.height - 0.5;
    inner.current.style.setProperty('--mx', String(mx));
    inner.current.style.setProperty('--my', String(my));
  };

  return (
    <section id="top" ref={root} className="relative isolate flex min-h-[92svh] flex-col justify-center overflow-hidden bg-ink grain"
      onMouseMove={onMove}>
      <div ref={inner} className="absolute inset-0" style={{ ['--mx' as string]: '0', ['--my' as string]: '0' }}>
        <div className="absolute inset-0 transition-transform duration-500 ease-out"
          style={{ transform: 'translate3d(calc(var(--mx) * 16px), calc(var(--my) * 10px), 0)' }}>
          <img src="/images/city/hero-night.webp" alt="" aria-hidden width={1920} height={1080}
            className="js-far h-full w-full scale-105 object-cover" />
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(229,57,53,.16),transparent_58%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/45 to-ink" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(9,11,16,.10),rgba(9,11,16,.45)_45%,rgba(9,11,16,.86))] rtl:bg-[linear-gradient(270deg,rgba(9,11,16,.10),rgba(9,11,16,.45)_45%,rgba(9,11,16,.86))]" />

      <div className="shell relative z-10 pb-24 pt-32 md:pb-28 md:pt-36">
        <div className="relative max-w-[40rem]">
          <div aria-hidden className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 bg-[radial-gradient(closest-side,rgba(9,11,16,.94),rgba(9,11,16,.72)_58%,transparent_100%)]" />
          <p className="js-hero-fade eyebrow">{t('hero.eyebrow')}</p>
          <h1 className="display hero-title mt-6 text-ivory">
            <span className="js-hero-line block">{t('hero.t1')}</span>
            <span className="js-hero-line block" style={{ color: 'var(--accent)' }}>{t('hero.t2')}</span>
          </h1>
          <p className="js-hero-fade mt-7 max-w-xl text-[15px] leading-relaxed text-ivory/60 md:text-base">{t('hero.sub')}</p>

          <div className="js-hero-fade mt-9 flex flex-wrap items-center gap-3">
            <Link to="/menu" className="btn btn-primary">{t('hero.cta1')}</Link>
            <Link to="/universe" className="btn btn-ghost">{t('hero.cta2')}</Link>
          </div>

          <ul className="js-hero-fade mt-10 flex flex-wrap items-baseline gap-x-7 gap-y-3 border-t border-ivory/10 pt-5">
            {[['hero.s1', 'hero.s1l'], ['hero.s2', 'hero.s2l'], ['hero.s3', 'hero.s3l']].map(([v, l]) => (
              <li key={v} className="flex items-baseline gap-2 whitespace-nowrap">
                <span className="font-display text-lg leading-none text-ivory">{t(v as never)}</span>
                <span className="font-ui text-[10px] uppercase tracking-[0.16em] text-ivory/45">{t(l as never)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-10 hidden justify-center md:flex">
        <span className="flex flex-col items-center gap-2 font-ui text-[9px] uppercase tracking-[0.36em] text-ivory/35">
          {t('hero.scroll')}
          <ArrowDown size={14} className="animate-bounce" />
        </span>
      </div>
    </section>
  );
}
