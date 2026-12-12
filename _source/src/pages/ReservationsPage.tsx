import { ReservationFlow } from '@/features/reservations/ReservationFlow';
import { useLang } from '@/i18n';

export function ReservationsPage() {
  const { t } = useLang();
  return (
    <div className="pt-[68px] md:pt-[76px]">
      <div className="relative overflow-hidden border-b border-ivory/10 bg-[#070A10] py-14 md:py-20">
        <img src="/images/city/hero-night-960.webp" alt="" aria-hidden width={960} height={540} loading="lazy" decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
        <div className="shell relative">
          <p className="eyebrow">{t('res.eyebrow')}</p>
          <h1 className="display title-xl mt-5 text-ivory">{t('res.title')}</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/50 md:text-base">{t('res.sub')}</p>
        </div>
      </div>
      <div className="bg-ink py-14 md:py-20">
        <div className="shell">
          <ReservationFlow />
        </div>
      </div>
    </div>
  );
}
