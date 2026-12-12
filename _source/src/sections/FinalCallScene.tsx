import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { branches } from '@/data/locations';
import { useLang } from '@/i18n';

/** SCENE 08 — THE FINAL CALL. The building at night, then the two doors in. */
export function FinalCallScene() {
  const { t, L } = useLang();

  return (
    <section id="scene-08" data-scene="08" className="relative isolate overflow-hidden bg-ink">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img src="/images/city/hero-night-960.webp" alt="" width={960} height={540} loading="lazy" decoding="async"
          className="h-full w-full object-cover opacity-70" style={{ filter: 'contrast(1.05) saturate(.9)' }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_72%,rgba(213,163,74,.28),transparent_46%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/70 to-ink" />
      </div>

      <div className="shell relative flex min-h-[92svh] flex-col justify-center py-24 text-center">
        <p className="scene-tag mx-auto"><b>08</b> {t('rail.s8')}</p>
        <h2 className="display kicker-xl mx-auto mt-8 max-w-4xl text-ivory">{t('s8.kicker')}</h2>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-ivory/60">{t('s8.sub')}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link to="/reservations" className="btn btn-primary">{t('s2.cta2')}</Link>
          <Link to="/menu" className="btn btn-ghost">{t('s2.cta1')}</Link>
        </div>
      </div>

      <div className="shell relative pb-20">
        <p className="text-center font-ui text-[10px] uppercase tracking-[0.32em] text-ivory/35">{t('s8.find')}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {branches.map((b) => (
            <div key={b.id} className="rounded-2xl border border-ivory/10 bg-ink/55 p-5 backdrop-blur-sm">
              <h3 className="display text-xl text-ivory">{L(b.name)}</h3>
              <p className="mt-3 font-ui text-[11px] text-ivory/45">{L(b.hours)}</p>
              <a href={`tel:${b.phone}`} className="mt-4 inline-flex items-center gap-2 font-ui text-[11px] uppercase tracking-[0.16em] text-ivory/70 transition hover:text-ivory">
                <Phone size={13} /> {b.phone}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
