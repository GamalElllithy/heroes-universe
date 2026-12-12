import { Phone, Clock } from 'lucide-react';
import { branches } from '@/data/locations';
import { SectionHead } from '@/components/shared/SectionHead';
import { Reveal } from '@/components/animations/Reveal';
import { useLang } from '@/i18n';

const isOpen = (hour: number, open: number, close: number) => (open <= close ? hour >= open && hour < close : hour >= open || hour < close);

export function Locations({ head = true }: { head?: boolean }) {
  const { t, L } = useLang();
  const now = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', hour12: false }).format(new Date()));

  return (
    <section id="locations" className="border-t border-ivory/10 bg-[#070A10] py-20 md:py-28">
      <div className="shell">
        {head && <SectionHead eyebrow={t('loc.eyebrow')} title={t('loc.title')} sub={t('loc.sub')} />}
        <div className={head ? 'mt-12 grid gap-4 md:grid-cols-3' : 'grid gap-4 md:grid-cols-3'}>
          {branches.map((b, i) => {
            const open = isOpen(now, 9, 2);
            return (
              <Reveal key={b.id} delay={i * 70}>
                <article className="flex h-full flex-col rounded-2xl border border-ivory/10 bg-graphite/40 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl uppercase tracking-wide text-ivory">{L(b.name)}</h3>
                    </div>
                    <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-ivory/12 px-2.5 py-1 font-ui text-[9px] uppercase tracking-[0.14em] text-ivory/60">
                      <span className={`h-1.5 w-1.5 rounded-full ${open ? 'bg-emerald-400' : 'bg-ivory/30'}`} />
                      {t(open ? 'loc.open' : 'loc.closed')}
                    </span>
                  </div>
                  <p className="mt-4 flex gap-2 text-[13px] text-ivory/50"><Clock size={15} className="mt-0.5 shrink-0 text-ivory/30" />{L(b.hours)}</p>
                  <p className="mt-2 flex gap-2 text-[13px] text-ivory/50"><Phone size={15} className="mt-0.5 shrink-0 text-ivory/30" /><span dir="ltr">{b.phone}</span></p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {b.tags.map((tag) => (
                      <li key={tag.en} className="rounded-full border border-ivory/10 px-2.5 py-1 font-ui text-[9px] uppercase tracking-[0.12em] text-ivory/45">{L(tag)}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex gap-2 border-t border-ivory/10 pt-4">
                    <a href={`tel:${b.phone}`} className="ms-auto font-ui text-[10px] uppercase tracking-[0.16em] text-ivory/60 hover:text-ivory">{t('loc.call')}</a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
