import { ArrowUpRight } from 'lucide-react';
import { events } from '@/data/events';
import { useLang } from '@/i18n';
import { useUI } from '@/store/ui';
import { Modal } from '@/components/ui/Modal';
import { ButtonLink } from '@/components/ui/Button';

/** Real photography behind each event, with the event's emblem as a badge. */
const PHOTO: Record<string, string> = {
  'comic-nights': '/images/space/g-table.webp',
  'movie-nights': '/images/city/hero-night-960.webp',
  'gaming-nights': '/images/space/g-room.webp',
  'character-days': '/images/food/p-heroes-cut.webp',
  seasonal: '/images/food/p-hero-cheesecake.webp',
  birthdays: '/images/food/p-molten-core.webp'
};
const photoOf = (id: string) => PHOTO[id] ?? '/images/city/hero-night-960.webp';

/** SCENE 07 — YOUR NEXT MISSION. Events as cinematic cards, plus the mission strip. */
export function MissionsScene() {
  const { t, L } = useLang();
  const eventId = useUI((s) => s.eventId);
  const openEvent = useUI((s) => s.openEvent);
  const current = events.find((e) => e.id === eventId);
  const [feature, ...rest] = events;

  return (
    <section id="scene-07" data-scene="07" className="relative border-t border-ivory/10 bg-[#070A10] py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 halftone opacity-20" />
      <div className="shell relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="scene-tag"><b>07</b> {t('rail.s7')}</p>
            <h2 className="display kicker-lg mt-5 text-ivory">{t('s7.title')}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/50 md:text-base">{t('s7.sub')}</p>
          </div>
        </div>

        {/* feature event */}
        {feature && (
          <button onClick={() => openEvent(feature.id)}
            className="group relative mt-12 block w-full overflow-hidden rounded-[26px] border border-ivory/10 text-start rail-card-shadow">
            <img src={photoOf(feature.id)} alt="" width={1200} height={800} loading="lazy" decoding="async" className="h-[340px] w-full object-cover opacity-85 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100 md:h-[460px]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/15" />
            <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(229,57,53,.20),transparent_58%)]" />
            <img src={feature.art} alt="" aria-hidden loading="lazy" decoding="async"
              className="absolute end-6 top-6 h-16 w-16 rounded-full border border-ivory/25 bg-ink/70 object-contain p-2 md:h-20 md:w-20" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-5 p-6 md:p-9">
              <div>
                <p className="font-ui text-[10px] uppercase tracking-[0.28em] text-gold">{L(feature.when)}</p>
                <h3 className="display mt-3 max-w-2xl text-3xl text-ivory md:text-5xl">{L(feature.title)}</h3>
                <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-ivory/60 md:text-sm">{L(feature.desc)}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-5 py-3 font-ui text-[11px] uppercase tracking-[0.18em] text-ivory/85 transition group-hover:border-ivory/60 group-hover:text-ivory">
                {t('events.details')} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
              </span>
            </div>
          </button>
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((e) => (
            <button key={e.id} onClick={() => openEvent(e.id)}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ivory/10 bg-graphite/40 text-start transition duration-500 hover:border-ivory/25">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={photoOf(e.id)} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/30 to-transparent" />
                <img src={e.art} alt="" aria-hidden loading="lazy"
                  className="absolute end-3 top-3 h-10 w-10 rounded-full border border-ivory/20 bg-ink/65 object-contain p-1.5" />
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
          ))}
        </div>

        {/* mission strip */}
        <div className="mt-14 rounded-[24px] border border-ivory/10 bg-ink/60 p-6 md:p-8">
          <p className="font-ui text-[10px] uppercase tracking-[0.3em] text-heroblue">{t('s7.missions')}</p>
          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {(['m1', 'm2', 'm3'] as const).map((k, i) => (
              <li key={k} className="flex gap-4 border-t border-ivory/10 pt-4 md:border-0 md:pt-0">
                <span className="font-display text-2xl leading-none text-ivory/25">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-[13px] leading-relaxed text-ivory/70">{t(`missions.${k}` as never)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[11px] text-ivory/35">{t('missions.note')}</p>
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
