import { story } from '@/data/story';
import { SectionHead } from '@/components/shared/SectionHead';
import { Reveal } from '@/components/animations/Reveal';
import { useLang } from '@/i18n';

export function Story() {
  const { t, L } = useLang();
  return (
    <section id="story" className="border-t border-ivory/10 bg-ink py-20 md:py-28">
      <div className="shell">
        <SectionHead eyebrow={t('story.eyebrow')} title={t('story.title')} sub={t('story.sub')} />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/10 md:grid-cols-5">
          {story.map((c, i) => (
            <Reveal key={c.n} delay={i * 70} as="li" className="bg-[#0B0E15] p-6 md:p-7">
              <span className="font-display text-3xl text-ivory/15">{c.n}</span>
              <h3 className="mt-4 font-display text-lg uppercase tracking-wide text-ivory">{L(c.title)}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-ivory/50">{L(c.body)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
