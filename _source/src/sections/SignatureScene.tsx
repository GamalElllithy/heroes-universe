import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { signature } from '@/data/signature';
import { menuItemById } from '@/data/menu';
import { useLang } from '@/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useUI } from '@/store/ui';
import { money } from '@/utils/format';
import { cn } from '@/utils/cn';

gsap.registerPlugin(ScrollTrigger);

/** SCENE 04 — THE SIGNATURE MENU. Scroll-driven product storytelling. */
export function SignatureScene() {
  const { t, lang, L } = useLang();
  const reduced = useReducedMotion();
  const openProduct = useUI((s) => s.openProduct);
  const [active, setActive] = useState(0);
  const outer = useRef<HTMLDivElement>(null);

  const items = signature.map((s) => ({ ...s, dish: menuItemById(s.menuId) }));
  const current = items[active];

  useEffect(() => {
    if (reduced) return;
    const el = outer.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const i = Math.min(items.length - 1, Math.max(0, Math.floor(self.progress * items.length * 0.999)));
        setActive((prev) => (prev === i ? prev : i));
      }
    });
    return () => st.kill();
  }, [reduced, items.length]);

  return (
    <section id="scene-04" data-scene="04" className="relative bg-[#080A0F]">
      {/* desktop: pinned scroll story */}
      <div ref={outer} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 transition-[background] duration-700"
            style={{ background: `radial-gradient(85% 95% at 74% 42%, ${current.accent}26, transparent 62%)` }} />
          <div aria-hidden className="pointer-events-none absolute inset-0 halftone opacity-[0.18]" />

          <div className="shell relative grid w-full grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] items-center gap-14">
            <div>
              <p className="scene-tag"><b>04</b> {t('rail.s4')}</p>
              <p className="mt-6 font-ui text-[11px] uppercase tracking-[0.3em]" style={{ color: current.accent }}>
                {t('s4.eyebrow')}
              </p>
              <h2 className="display kicker-lg mt-4 max-w-xl text-ivory">{t('s4.title')}</h2>

              <div key={current.id} className="animate-fadeUp mt-10 max-w-lg">
                <div className="flex items-baseline gap-7">
                  <span className="w-[92px] shrink-0 font-display text-[64px] leading-none" style={{ color: current.accent }}>{current.index}</span>
                  <div>
                    <p className="font-ui text-[9px] uppercase tracking-[0.3em] text-ivory/40">{L(current.kicker)}</p>
                    <h3 className="display mt-1 text-3xl text-ivory xl:text-4xl">{current.dish ? L(current.dish.name) : ''}</h3>
                  </div>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-ivory/60">{L(current.line)}</p>
                <div className="mt-6 flex items-center gap-5">
                  <span className="font-display text-2xl text-ivory">{current.dish ? money(current.dish.price, lang) : ''}</span>
                  <button onClick={() => openProduct(current.menuId)}
                    className="inline-flex items-center gap-2 font-ui text-[11px] uppercase tracking-[0.2em] text-ivory/70 transition hover:text-ivory">
                    {t('s4.order')} <ArrowRight size={14} className="rtl:-scale-x-100" />
                  </button>
                </div>
                <Link to="/menu" className="btn btn-primary mt-8">{t('s4.view')}</Link>
              </div>

              <div className="mt-12 flex max-w-md items-center gap-3">
                {items.map((p, i) => (
                  <span key={p.id} className="h-[2px] flex-1 overflow-hidden bg-ivory/25">
                    <span className="block h-full origin-left transition-transform duration-500"
                      style={{ background: p.accent, transform: `scaleX(${i <= active ? 1 : 0})` }} />
                  </span>
                ))}
                <span className="ms-2 font-ui text-[10px] uppercase tracking-[0.24em] text-ivory/35">
                  {current.index} / 03
                </span>
              </div>
            </div>

            <div className="relative">
              <div aria-hidden className="absolute -inset-6 rounded-full blur-3xl transition-colors duration-700"
                style={{ background: `${current.accent}22` }} />
              <button onClick={() => openProduct(current.menuId)}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-ivory/12 rail-card-shadow"
                aria-label={current.dish ? L(current.dish.name) : ''}>
                {items.map((p, i) => (
                  <span key={p.id}
                    className={cn('absolute inset-0 transition-all duration-500 ease-out',
                      i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0')}>
                    <img src={`/images/food/p-${p.menuId}.webp`} alt="" width={900} height={1100}
                      className="h-full w-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
                  </span>
                ))}
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                <span aria-hidden className="absolute bottom-5 start-5 font-display text-[80px] leading-none text-ivory/15">
                  {current.index}
                </span>
              </button>
              <p className="mt-4 text-center font-ui text-[9px] uppercase tracking-[0.3em] text-ivory/30">{t('s4.hint')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* mobile: swipe cards */}
      <div className="py-16 lg:hidden">
        <div className="shell">
          <p className="scene-tag"><b>04</b> {t('rail.s4')}</p>
          <h2 className="display kicker-lg mt-5 text-ivory">{t('s4.title')}</h2>
        </div>
        <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2">
          {items.map((p) => (
            <article key={p.id} className="w-[82vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-ivory/12 bg-graphite/40">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={`/images/food/p-${p.menuId}.webp`} alt="" className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                <span className="absolute bottom-3 start-4 font-display text-[52px] leading-none" style={{ color: p.accent }}>{p.index}</span>
              </div>
              <div className="p-5">
                <p className="font-ui text-[9px] uppercase tracking-[0.28em]" style={{ color: p.accent }}>{L(p.kicker)}</p>
                <h3 className="display mt-2 text-2xl text-ivory">{p.dish ? L(p.dish.name) : ''}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-ivory/55">{L(p.line)}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-xl text-ivory">{p.dish ? money(p.dish.price, lang) : ''}</span>
                  <button onClick={() => openProduct(p.menuId)} className="btn btn-primary !px-5 !py-2.5 !text-[11px]">
                    {t('s4.order')}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="shell mt-8">
          <Link to="/menu" className="btn btn-ghost w-full">{t('s4.view')}</Link>
        </div>
      </div>
    </section>
  );
}
