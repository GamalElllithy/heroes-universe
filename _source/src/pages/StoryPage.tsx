import { Story } from '@/features/story/Story';
import { Gallery } from '@/features/gallery/Gallery';
import { useLang } from '@/i18n';

export function StoryPage() {
  const { t } = useLang();
  return (
    <div className="pt-[68px] md:pt-[76px]">
      <div className="relative overflow-hidden border-b border-ivory/10 bg-[#070A10] py-14 md:py-20">
        <img src="/images/space/g-interior.webp" alt="" aria-hidden width={1200} height={900} loading="lazy" decoding="async" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-transparent" />
        <div className="shell relative">
          <p className="eyebrow">{t('story.eyebrow')}</p>
          <h1 className="display title-xl mt-5 text-ivory">{t('story.title')}</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/50 md:text-base">{t('story.sub')}</p>
        </div>
      </div>
      <Story />
      <Gallery />
    </div>
  );
}
