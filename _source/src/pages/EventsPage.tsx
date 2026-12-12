import { Events } from '@/features/events/Events';
import { useLang } from '@/i18n';

export function EventsPage() {
  const { t } = useLang();
  return (
    <div className="pt-[68px] md:pt-[76px]">
      <div className="border-b border-ivory/10 bg-[#070A10] py-14 md:py-20">
        <div className="shell">
          <p className="eyebrow">{t('events.eyebrow')}</p>
          <h1 className="display title-xl mt-5 text-ivory">{t('events.title')}</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/50 md:text-base">{t('events.sub')}</p>
        </div>
      </div>
      <Events />
    </div>
  );
}
