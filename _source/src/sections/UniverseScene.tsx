import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroes } from '@/data/characters';
import { menuItemById } from '@/data/menu';
import { useLang } from '@/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useHeroPick } from '@/store/hero';
import { money } from '@/utils/format';

gsap.registerPlugin(ScrollTrigger);

/** SCENE 05 — THE UNIVERSE. A horizontal character rail that the scroll drives. */
export function UniverseScene() {
  const { t, lang, L, dir } = useLang();
  const rtl = dir === 'rtl';
  const reduced = useReducedMotion();
  const pickedId = useHeroPick((s) => s.heroId);
  const setHero = useHeroPick((s) => s.setHero);
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      const el = track.current;
      if (!el || !window.matchMedia('(min-width: 1024px)').matches) { setDist(0); return; }
      setDist(Math.max(0, el.scrollWidth - window.innerWidth + 40));
    };
    measure();
    window.addEventListener('resize', measure);
    const timer = window.setTimeout(() => { measure(); ScrollTrigger.refresh(); }, 600);
    return () => { window.removeEventListener('resize', measure); window.clearTimeout(timer); };
  }, [lang]);

  useEffect(() => {
    if (reduced || dist === 0) return;
    const ctx = gsap.context(() => {
      /* RTL lays the rail out from the right edge, so the track has to travel the
         other way for the cards to come into view. One sign, both directions. */
      gsap.fromTo(track.current, { x: 0 }, {
        x: rtl ? dist : -dist,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top top',
          end: `+=${dist}`,
          scrub: 0.6,
          invalidateOnRefresh: true
        }
      });
    }, wrap);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [reduced, dist, rtl]);

  return (
    <section id="scene-05" data-scene="05" className="relative bg-[#070A10]">
      <div ref={wrap} style={dist ? { height: `calc(100svh + ${dist}px)` } : undefined}>
        <div className="lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden lg:pt-14">
          <div className="shell w-full pb-8 pt-16 lg:pb-10 lg:pt-0">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="scene-tag"><b>05</b> {t('rail.s5')}</p>
                <h2 className="display kicker-lg mt-5 text-ivory">{t('s5.title')}</h2>
                <p className="mt-4 text-sm leading-relaxed text-ivory/50 md:text-base">{t('s5.sub')}</p>
              </div>
              <p className="hidden font-ui text-[10px] uppercase tracking-[0.3em] text-ivory/30 lg:block">{t('s5.drag')}</p>
            </div>
          </div>

          <div className="no-scrollbar overflow-x-auto pb-10 lg:overflow-visible">
            <div ref={track} className="flex gap-5 px-5 lg:px-[max(18px,calc((100vw-1240px)/2+18px))] lg:will-change-transform">
              {heroes.map((h) => {
                const meal = menuItemById(h.signatureMeal);
                const picked = pickedId === h.id;
                return (
                  <article key={h.id}
                    className="relative flex w-[86vw] shrink-0 snap-center flex-col overflow-hidden rounded-[26px] border border-ivory/10 rail-card-shadow sm:w-[70vw] lg:h-[62svh] lg:w-[54vw] lg:max-w-[860px] lg:flex-row"
                    style={{ background: `radial-gradient(120% 120% at 78% 18%, ${h.colors.accent}2e, #0C1017 62%)` }}>
                    <div className="relative flex items-center justify-center px-6 pt-8 lg:w-[46%] lg:pt-0">
                      <div aria-hidden className="absolute inset-0 spot-light opacity-40" />
                      <img src={h.art} alt={`${h.name} — ${L(h.role)}`} width={600} height={760} loading="lazy"
                        className="relative h-[240px] w-auto drop-shadow-[0_30px_60px_rgba(0,0,0,.6)] lg:h-[74%]" />
                    </div>
                    <div className="relative flex flex-1 flex-col justify-center gap-3 p-6 lg:p-9">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-sm tracking-[0.2em] text-ivory/35">{h.index}</span>
                        <span className="h-px flex-1 bg-ivory/10" />
                        <span className="font-ui text-[10px] uppercase tracking-[0.2em]" style={{ color: h.colors.accent }}>{L(h.role)}</span>
                      </div>
                      <h3 className="display text-3xl text-ivory lg:text-5xl">{h.name}</h3>
                      <p className="font-ui text-[11px] uppercase tracking-[0.16em] text-ivory/45">{L(h.tagline)}</p>
                      <p className="max-w-md text-[13px] leading-relaxed text-ivory/60 lg:text-sm">{L(h.story)}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-ivory/10 pt-4">
                        <span className="font-ui text-[9px] uppercase tracking-[0.24em] text-ivory/35">{t('s5.sig')}</span>
                        <span className="text-sm text-ivory/85">{meal ? L(meal.name) : '—'}</span>
                        <span className="font-ui text-[11px] text-ivory/40">{meal ? money(meal.price, lang) : ''}</span>
                      </div>
                      <button onClick={() => setHero(picked ? null : h.id)}
                        className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border px-5 py-2.5 font-ui text-[11px] uppercase tracking-[0.16em] transition"
                        style={{
                          borderColor: picked ? h.colors.accent : 'rgba(244,240,232,.22)',
                          background: picked ? h.colors.accent : 'transparent',
                          color: picked ? '#fff' : 'rgba(244,240,232,.8)'
                        }}>
                        {picked && <Check size={13} />}
                        {picked ? t('universe.picked') : t('universe.pick')}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
