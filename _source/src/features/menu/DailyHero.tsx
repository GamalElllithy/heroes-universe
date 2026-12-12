import { publicMenu } from '@/data/menu';
import { heroById } from '@/data/characters';
import { useLang } from '@/i18n';
import { useUI } from '@/store/ui';
import { money } from '@/utils/format';
import { Reveal } from '@/components/animations/Reveal';

/** THE DAILY HERO — one dish on offer each day, chosen from the date so it changes without a server. */
export function DailyHero() {
  const { t, L, lang } = useLang();
  const openProduct = useUI((s) => s.openProduct);
  const day = Math.floor(Date.now() / 86400000);
  const item = publicMenu[day % publicMenu.length];
  const hero = heroById(item.hero);
  const offer = Math.round(item.price * 0.8);

  return (
    <section className="border-t border-ivory/10 bg-[#070A10] py-14 md:py-20">
      <div className="shell">
        <Reveal className="relative overflow-hidden rounded-3xl border border-ivory/10">
          <div className="grid md:grid-cols-[1fr_1.1fr]">
            <div className="relative aspect-[4/3] md:aspect-auto">
              <img src={item.photo ?? item.art} alt={L(item.name)} className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070A10] via-transparent to-transparent md:bg-gradient-to-r" />
            </div>
            <div className="flex flex-col justify-center gap-3 p-6 md:p-10">
              <p className="eyebrow">{t('daily.eyebrow')}</p>
              <h3 className="display title-md text-ivory">{L(item.name)}</h3>
              <p className="max-w-md text-sm leading-relaxed text-ivory/55">{L(item.desc)}</p>
              {hero && <p className="font-ui text-[10px] uppercase tracking-[0.16em] text-ivory/40">{t('menu.forYouBy', { hero: hero.name })}</p>}
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <span className="font-display text-2xl text-ivory">{money(offer, lang)}</span>
                <span className="font-ui text-sm text-ivory/30 line-through">{money(item.price, lang)}</span>
                <button onClick={() => openProduct(item.id)} className="btn btn-primary !px-6 !py-3">{t('daily.cta')}</button>
              </div>
              <p className="mt-1 font-ui text-[10px] uppercase tracking-[0.14em] text-ivory/25">{t('daily.note')}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
