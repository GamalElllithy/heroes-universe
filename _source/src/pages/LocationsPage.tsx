import { Locations } from '@/features/locations/Locations';
import { useLang } from '@/i18n';

export function LocationsPage() {
  const { t } = useLang();
  return (
    <div className="pt-[68px] md:pt-[76px]">
      <div className="border-b border-ivory/10 bg-[#070A10] py-14 md:py-20">
        <div className="shell">
          <p className="eyebrow">{t('loc.eyebrow')}</p>
          <h1 className="display title-xl mt-5 text-ivory">{t('loc.title')}</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/50 md:text-base">{t('loc.sub')}</p>
        </div>
      </div>
      <Locations head={false} />
    </div>
  );
}
