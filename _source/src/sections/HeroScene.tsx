import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLang } from '@/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { menuItemById } from '@/data/menu';
import { money } from '@/utils/format';

gsap.registerPlugin(ScrollTrigger);

/** Rising embers. Cheap canvas, no library, off for reduced-motion. */
function Embers() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    let w = 0, h = 0, raf = 0;
    const parts = Array.from({ length: 42 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + 0.4,
      v: Math.random() * 0.00022 + 0.00005, d: (Math.random() - 0.5) * 0.00012,
      a: Math.random() * 0.45 + 0.1
    }));
    const resize = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    /* The embers used to repaint forever, on every frame, even when the hero was
       long gone. They now stop when the canvas leaves the screen or the tab hides. */
    let running = false;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.y -= p.v; p.x += p.d;
        if (p.y < -0.04) { p.y = 1.04; p.x = Math.random(); }
        ctx.beginPath();
        ctx.fillStyle = `rgba(229,57,53,${p.a})`;
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (running) return; running = true; raf = requestAnimationFrame(tick); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0 });
    io.observe(c);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);
    start();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', resize);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}

/** SCENE 02 — THE MAIN HERO. */
export function HeroScene() {
  const { t, lang, L } = useLang();
  const reduced = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const burger = menuItemById('forge-double');

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (reduced) return;

    let seen = false;
    try { seen = sessionStorage.getItem('heroes-intro-seen') === '1'; } catch { /* private mode */ }
    const skipped = new URLSearchParams(window.location.search).has('skipintro');
    const delay = seen || skipped ? 0.15 : 2.4;

    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' }, delay })
        .from('.js-h-line', { yPercent: 116, opacity: 0, duration: 1.15, stagger: 0.11 })
        .from('.js-h-fade', { y: 22, opacity: 0, duration: 0.9, stagger: 0.09 }, '-=0.75')
        .from('.js-h-plate', { scale: 0.84, rotate: -5, opacity: 0, duration: 1.5, ease: 'power2.out' }, '-=1.2');

      gsap.to('.js-h-city', {
        yPercent: 14, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.js-h-plate-wrap', {
        yPercent: -10, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.js-h-copy', {
        y: -70, opacity: 0.15, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true }
      });
    }, el);
    return () => ctx.revert();
  }, [reduced, lang]);

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !root.current) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    root.current.style.setProperty('--mx', String((e.clientX - r.left) / r.width - 0.5));
    root.current.style.setProperty('--my', String((e.clientY - r.top) / r.height - 0.5));
  };

  return (
    <section
      id="scene-02"
      data-scene="02"
      ref={root}
      onMouseMove={onMove}
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink grain"
      style={{ ['--mx' as string]: '0', ['--my' as string]: '0' }}
    >
      {/* city */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="js-h-city absolute inset-0 will-change-transform"
          style={{ transform: 'translate3d(calc(var(--mx) * -18px), calc(var(--my) * -12px), 0) scale(1.06)' }}>
          <img src="/images/city/hero-night.webp" alt="" width={1920} height={1080}
            srcSet="/images/city/hero-night-960.webp 960w, /images/city/hero-night-1280.webp 1280w, /images/city/hero-night.webp 1920w"
            sizes="100vw" fetchPriority="high" decoding="async"
            className="h-full w-full object-cover" style={{ filter: 'contrast(1.06) saturate(0.92)' }} />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_64%_42%,rgba(229,57,53,.18),transparent_56%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/55 to-ink" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,11,16,.96),rgba(9,11,16,.72)_38%,rgba(9,11,16,.12)_66%,rgba(9,11,16,.55))] rtl:bg-[linear-gradient(270deg,rgba(9,11,16,.96),rgba(9,11,16,.72)_38%,rgba(9,11,16,.12)_66%,rgba(9,11,16,.55))]" />
      </div>

      <Embers />


      <div className="shell relative z-20 grid min-h-[100svh] items-center gap-10 pb-24 pt-28 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.92fr)] lg:gap-14 lg:pb-28 lg:pt-32">
        {/* plate */}
        <div className="js-h-plate-wrap order-first mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:order-last lg:max-w-none"
          style={{ transform: 'translate3d(calc(var(--mx) * 12px), calc(var(--my) * 8px), 0)' }}>
          <div className="js-h-plate relative">
            <div aria-hidden className="absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(229,57,53,.34),transparent_70%)] blur-2xl" />
            <div className="relative overflow-hidden rounded-[26px] border border-ivory/12 rail-card-shadow">
              <img src="/images/food/p-forge-double.webp" alt={burger ? L(burger.name) : ''} width={900} height={700} fetchPriority="high" decoding="async"
                className="aspect-[4/3] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-5">
                <div>
                  <p className="font-ui text-[9px] uppercase tracking-[0.3em] text-herored">{t('s2.sig')}</p>
                  <p className="mt-1 font-display text-xl uppercase leading-none tracking-wide text-ivory md:text-2xl">
                    {burger ? L(burger.name) : ''}
                  </p>
                </div>
                <span className="whitespace-nowrap font-ui text-[13px] text-ivory/80">{burger ? money(burger.price, lang) : ''}</span>
              </div>
            </div>
          </div>
        </div>

        {/* copy */}
        <div className="js-h-copy headline-band relative -mx-4 px-4 py-6 sm:mx-0 sm:px-0">
          <p className="js-h-fade eyebrow">{t('s2.eyebrow')}</p>
          <h1 className="display hero-h1 mt-5 text-ivory">
            <span className="mask-line"><span className="js-h-line block">{t('s2.t1')}</span></span>
            <span className="mask-line"><span className="js-h-line block" style={{ color: 'var(--accent)' }}>{t('s2.t2')}</span></span>
            <span className="mask-line"><span className="js-h-line block">{t('s2.t3')}</span></span>
          </h1>
          <p className="js-h-fade mt-7 max-w-lg text-[15px] leading-relaxed text-ivory/60 md:text-base">{t('s2.sub')}</p>
          <div className="js-h-fade mt-9 flex flex-wrap items-center gap-3">
            <Link to="/menu" className="btn btn-primary">{t('s2.cta1')}</Link>
            <Link to="/reservations" className="btn btn-ghost">{t('s2.cta2')}</Link>
          </div>
          <p className="js-h-fade mt-8 flex items-center gap-3 font-ui text-[10px] uppercase tracking-[0.26em] text-ivory/35">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-heroblue" />
            {t('s2.open')}
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 z-20 hidden justify-center md:flex">
        <span className="flex flex-col items-center gap-2 font-ui text-[9px] uppercase tracking-[0.34em] text-ivory/35">
          {t('s2.scroll')}
          <ArrowDown size={14} className="animate-bounce" />
        </span>
      </div>
    </section>
  );
}
