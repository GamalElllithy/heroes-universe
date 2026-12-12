import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { heroes } from '@/data/characters';
import { menuItemById } from '@/data/menu';
import { SectionHead } from '@/components/shared/SectionHead';
import { Reveal } from '@/components/animations/Reveal';
import { useLang } from '@/i18n';
import { useHeroPick } from '@/store/hero';
import { money } from '@/utils/format';
import { cn } from '@/utils/cn';

export function Universe() {
  const { t, L, lang } = useLang();
  const rail = useRef<HTMLDivElement>(null);
  const heroId = useHeroPick((s) => s.heroId);
  const setHero = useHeroPick((s) => s.setHero);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    const amount = el.clientWidth * 0.72;
    el.scrollBy({ left: (rtl ? -1 : 1) * dir * amount, behavior: 'smooth' });
  };

  return (
    <section id="universe" className="relative overflow-hidden border-t border-ivory/10 bg-[#070A10] py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0 halftone opacity-[0.35]" />
      <div className="shell relative">
        <div className="flex flex-col gap-6">
          <SectionHead eyebrow={t('universe.eyebrow')} title={t('universe.title')} sub={t('universe.sub')} />
          <div className="flex items-center gap-2">
            <button onClick={() => step(-1)} aria-label={t('universe.prev')}
              className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-ivory/45 hover:text-ivory">
              <ChevronLeft size={18} className="rtl:-scale-x-100" />
            </button>
            <button onClick={() => step(1)} aria-label={t('universe.next')}
              className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-ivory/45 hover:text-ivory">
              <ChevronRight size={18} className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>

      <div ref={rail} className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-[7vw] pb-4 md:px-[15vw] lg:px-[27vw]">
        {heroes.map((h) => {
          const meal = menuItemById(h.signatureMeal);
          const drink = menuItemById(h.signatureDrink);
          const picked = heroId === h.id;
          return (
            <article key={h.id} className="w-[86vw] shrink-0 snap-center md:w-[70vw] lg:w-[46vw]">
              <div className="panel relative grid overflow-hidden rounded-3xl md:grid-cols-2" style={{ boxShadow: `0 40px 120px -70px ${h.colors.accent}` }}>
                <div aria-hidden className="pointer-events-none absolute inset-0 opacity-70"
                  style={{ background: `radial-gradient(circle at 22% 30%, ${h.colors.accent}33, transparent 62%)` }} />
                <div className="relative flex items-center justify-center p-6 md:p-8">
                  <img src={h.art} alt={`${h.name} — ${L(h.role)}`} width={600} height={760} loading="lazy"
                    className="h-[280px] w-auto md:h-[400px]" />
                </div>
                <div className="relative flex flex-col justify-center gap-4 p-6 md:p-9">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm tracking-[0.2em] text-ivory/35">{h.index}</span>
                    <span className="h-px flex-1 bg-ivory/10" />
                    <span className="font-ui text-[10px] uppercase tracking-[0.2em]" style={{ color: h.colors.accent }}>{L(h.role)}</span>
                  </div>
                  <h3 className="display text-3xl text-ivory md:text-4xl">{h.name}</h3>
                  <p className="font-ui text-xs uppercase tracking-[0.14em] text-ivory/45">{L(h.tagline)}</p>
                  <p className="text-sm leading-relaxed text-ivory/60">{L(h.story)}</p>
                  <ul className="flex flex-wrap gap-2">
                    {h.traits.map((tr) => (
                      <li key={tr.en} className="rounded-full border px-3 py-1 font-ui text-[10px] uppercase tracking-[0.14em]"
                        style={{ borderColor: `${h.colors.accent}55`, color: h.colors.accent }}>{L(tr)}</li>
                    ))}
                  </ul>
                  <dl className="mt-1 grid gap-3 border-t border-ivory/10 pt-4 sm:grid-cols-2">
                    <div>
                      <dt className="font-ui text-[9px] uppercase tracking-[0.2em] text-ivory/35">{t('universe.meal')}</dt>
                      <dd className="mt-1 text-sm text-ivory/85">{meal ? L(meal.name) : '—'}</dd>
                      <dd className="font-ui text-[11px] text-ivory/40">{meal ? money(meal.price, lang) : ''}</dd>
                    </div>
                    <div>
                      <dt className="font-ui text-[9px] uppercase tracking-[0.2em] text-ivory/35">{t('universe.drink')}</dt>
                      <dd className="mt-1 text-sm text-ivory/85">{drink ? L(drink.name) : '—'}</dd>
                      <dd className="font-ui text-[11px] text-ivory/40">{drink ? money(drink.price, lang) : ''}</dd>
                    </div>
                  </dl>
                  <button onClick={() => setHero(picked ? null : h.id)}
                    className={cn('btn mt-2 self-start !px-6 !py-3', picked ? 'btn-ghost' : 'btn-primary')}
                    style={picked ? undefined : { background: h.colors.accent, boxShadow: `0 14px 40px -18px ${h.colors.accent}` }}>
                    {picked ? <><Check size={15} /> {t('universe.picked')}</> : t('universe.pick')}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="shell mt-6 flex items-center justify-between">
        <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-ivory/30">{t('universe.hint')}</p>
        {heroId && (
          <button onClick={() => setHero(null)} className="font-ui text-[10px] uppercase tracking-[0.2em] text-ivory/45 underline decoration-ivory/20 underline-offset-4 hover:text-ivory">
            {t('universe.clear')}
          </button>
        )}
      </div>
    </section>
  );
}
