import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { FEATURED_ID, menuItemById } from '@/data/menu';
import { heroById } from '@/data/characters';
import { useLang } from '@/i18n';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useUI } from '@/store/ui';
import { money } from '@/utils/format';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedDish() {
  const { t, L, lang } = useLang();
  const reduced = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const openProduct = useUI((s) => s.openProduct);
  const item = menuItemById(FEATURED_ID);
  const hero = heroById(item?.hero);

  useEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.js-feat-img', { scale: 1.08, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from('.js-feat-step', {
        opacity: 0, y: 24, stagger: 0.12, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: root.current, start: 'top 65%' }
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  if (!item) return null;

  return (
    <section className="relative overflow-hidden border-t border-ivory/10 bg-[#080A11] py-20 md:py-28" ref={root}>
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: `radial-gradient(circle at 70% 40%, ${hero?.colors.accent ?? '#E53935'}22, transparent 60%)` }} />
      <div className="shell relative grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative overflow-hidden rounded-3xl border border-ivory/10">
          <img src={item.photo ?? item.art} alt={L(item.name)} className="js-feat-img h-full w-full object-cover" width={800} height={600} loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 start-4 rounded-full border border-ivory/20 bg-ink/70 px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.18em] text-ivory/80 backdrop-blur">
            {hero?.name ?? 'HEROES'}
          </div>
        </div>

        <div>
          <p className="eyebrow">{t('menu.forYou')}</p>
          <h2 className="display title-lg mt-4 text-ivory">{L(item.name)}</h2>
          <p className="js-feat-step mt-4 max-w-md text-sm leading-relaxed text-ivory/55">{L(item.desc)}</p>

          <ul className="mt-8 space-y-3 border-t border-ivory/10 pt-6">
            {L(item.ingredients).split(/[،,]/).map((line, i) => (
              <li key={i} className="js-feat-step flex items-center gap-3 text-sm text-ivory/70">
                <span className="font-ui text-[10px] tracking-[0.2em] text-ivory/30">{String(i + 1).padStart(2, '0')}</span>
                {line.trim()}
              </li>
            ))}
          </ul>

          <div className="js-feat-step mt-8 flex flex-wrap items-center gap-4">
            <span className="font-display text-2xl text-ivory">{money(item.price, lang)}</span>
            <button className="btn btn-primary" onClick={() => openProduct(item.id)}>
              {t('product.add')} <ArrowRight size={15} className="rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
