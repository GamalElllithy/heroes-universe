import { MenuSection } from '@/features/menu/MenuSection';
import { FeaturedDish } from '@/features/products/FeaturedDish';
import { DailyHero } from '@/features/menu/DailyHero';
import { Missions } from '@/features/menu/Missions';
import { useLang } from '@/i18n';

export function MenuPage() {
  const { t } = useLang();
  return (
    <div className="pt-[68px] md:pt-[76px]">
      <div className="border-b border-ivory/10 bg-[#070A10] py-14 md:py-20">
        <div className="shell">
          <p className="eyebrow">{t('menu.eyebrow')}</p>
          <h1 className="display title-xl mt-5 text-ivory">{t('menu.title')}</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/50 md:text-base">{t('menu.sub')}</p>
        </div>
      </div>
      <MenuSection page />
      <DailyHero />
      <Missions />
      <FeaturedDish />
    </div>
  );
}
