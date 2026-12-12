import { Link } from 'react-router-dom';
import { Universe } from '@/features/universe/Universe';
import { heroes } from '@/data/characters';
import { useLang } from '@/i18n';
import { Reveal } from '@/components/animations/Reveal';
import { useHeroPick } from '@/store/hero';

export function UniversePage() {
  const { t, L } = useLang();
  const setHero = useHeroPick((s) => s.setHero);
  return (
    <div className="pt-[68px] md:pt-[76px]">
      <div className="relative overflow-hidden border-b border-ivory/10 bg-[#070A10] py-14 md:py-20">
        <img src="/images/city/hero-night-960.webp" alt="" aria-hidden width={960} height={540} loading="lazy" decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
        <div className="shell relative">
          <p className="eyebrow">{t('universe.eyebrow')}</p>
          <h1 className="display title-xl mt-5 text-ivory">{t('universe.title')}</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/50 md:text-base">{t('universe.sub')}</p>
        </div>
      </div>
      <Universe />
      <section className="border-t border-ivory/10 bg-ink py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {heroes.map((h, i) => (
              <Reveal key={h.id} delay={i * 50}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ivory/10 bg-graphite/40">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={h.art} alt={h.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-ui text-[10px] uppercase tracking-[0.18em]" style={{ color: h.colors.accent }}>{L(h.role)}</p>
                    <h2 className="mt-2 font-display text-xl uppercase tracking-wide text-ivory">{h.name}</h2>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ivory/50">{L(h.story)}</p>
                    <button onClick={() => setHero(h.id)} className="mt-4 self-start font-ui text-[10px] uppercase tracking-[0.16em] text-ivory/60 hover:text-ivory">
                      {t('universe.pick')} →
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/menu" className="btn btn-primary">{t('menu.seeAll')}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
