import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gallery } from '@/data/story';
import { SectionHead } from '@/components/shared/SectionHead';
import { useLang } from '@/i18n';

export function Gallery() {
  const { t, L } = useLang();
  const rail = useRef<HTMLDivElement>(null);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === 'rtl';
    el.scrollBy({ left: (rtl ? -1 : 1) * dir * el.clientWidth * 0.7, behavior: 'smooth' });
  };

  return (
    <section id="gallery" className="border-t border-ivory/10 bg-[#070A10] py-20 md:py-28">
      <div className="shell flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow={t('gallery.eyebrow')} title={t('gallery.title')} sub={t('gallery.sub')} />
        <div className="hidden gap-2 md:flex">
          <button onClick={() => step(-1)} aria-label={t('universe.prev')} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-ivory/45 hover:text-ivory">
            <ChevronLeft size={18} className="rtl:-scale-x-100" />
          </button>
          <button onClick={() => step(1)} aria-label={t('universe.next')} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition hover:border-ivory/45 hover:text-ivory">
            <ChevronRight size={18} className="rtl:-scale-x-100" />
          </button>
        </div>
      </div>

      <div ref={rail} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(18px,calc((100vw-1240px)/2+18px))] pb-4">
        {gallery.map((g) => (
          <figure key={g.src} className="group relative w-[74vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-ivory/10 sm:w-[46vw] lg:w-[30vw]">
            <img src={g.src} alt={L(g.caption)} loading="lazy" width={800} height={600}
              className={`w-full object-cover transition duration-700 group-hover:scale-105 ${g.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-4 font-ui text-[11px] uppercase tracking-[0.18em] text-ivory/75">
              {L(g.caption)}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
