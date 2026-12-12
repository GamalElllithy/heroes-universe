import { ArrowUpRight } from 'lucide-react';
import { events } from '@/data/events';
import { SectionHead } from '@/components/shared/SectionHead';
import { Reveal } from '@/components/animations/Reveal';
import { Modal } from '@/components/ui/Modal';
import { ButtonLink } from '@/components/ui/Button';
import { useLang } from '@/i18n';
import { useUI } from '@/store/ui';

export function Events() {
  const { t, L } = useLang();
  const eventId = useUI((s) => s.eventId);
  const openEvent = useUI((s) => s.openEvent);
  const current = events.find((e) => e.id === eventId);

  return (
    <section id="events" className="border-t border-ivory/10 bg-ink py-20 md:py-28">
      <div className="shell">
        <SectionHead eyebrow={t('events.eyebrow')} title={t('events.title')} sub={t('events.sub')} />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e, i) => (
            <Reveal key={e.id} delay={i * 60}>
              <button onClick={() => openEvent(e.id)}
                className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-ivory/10 bg-graphite/50 text-start transition duration-500 hover:border-ivory/25">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={e.art} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-ui text-[10px] uppercase tracking-[0.18em] text-gold">{L(e.when)}</p>
                  <h3 className="mt-2 font-display text-xl uppercase tracking-wide text-ivory">{L(e.title)}</h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-ivory/50">{L(e.desc)}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-ui text-[10px] uppercase tracking-[0.18em] text-ivory/60 group-hover:text-ivory">
                    {t('events.details')} <ArrowUpRight size={13} className="rtl:-scale-x-100" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={Boolean(current)} onClose={() => openEvent(null)} label={current ? L(current.title) : ''} className="max-w-2xl">
        {current && (
          <div>
            <img src={current.art} alt="" className="h-48 w-full object-cover" />
            <div className="p-6 md:p-8">
              <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-gold">{L(current.when)}</p>
              <h3 className="display mt-2 text-2xl text-ivory md:text-3xl">{L(current.title)}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/60">{L(current.detail)}</p>
              <div className="mt-5 rounded-xl border border-ivory/10 p-4">
                <p className="label !mb-1">{t('events.entry')}</p>
                <p className="text-sm text-ivory/80">{L(current.entry)}</p>
              </div>
              <ButtonLink to={`/reservations?event=${current.id}`} className="mt-6 w-full" onClick={() => openEvent(null)}>
                {t('events.book')}
              </ButtonLink>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
