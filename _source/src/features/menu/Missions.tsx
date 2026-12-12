import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { useLang } from '@/i18n';
import { Reveal } from '@/components/animations/Reveal';

const KEY = 'heroes-missions';

export function Missions() {
  const { t } = useLang();
  const [joined, setJoined] = useState(() => {
    try { return localStorage.getItem(KEY) === '1'; } catch { return false; }
  });
  const join = () => {
    try { localStorage.setItem(KEY, '1'); } catch { /* ignore */ }
    setJoined(true);
  };

  const cards = [t('missions.m1'), t('missions.m2'), t('missions.m3')];

  return (
    <section className="border-t border-ivory/10 bg-ink py-14 md:py-20">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{t('missions.eyebrow')}</p>
            <h2 className="display title-md mt-3 text-ivory">{t('missions.title')}</h2>
          </div>
          <button onClick={join} className={joined ? 'btn btn-ghost' : 'btn btn-primary'}>
            {joined ? <><Check size={15} /> {t('missions.joined')}</> : <><Sparkles size={15} /> {t('missions.join')}</>}
          </button>
        </div>
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c} delay={i * 60} className="rounded-2xl border border-ivory/10 bg-graphite/40 p-5">
              <span className="font-display text-2xl text-ivory/15">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-2 text-sm leading-relaxed text-ivory/70">{c}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 font-ui text-[10px] uppercase tracking-[0.16em] text-ivory/25">{t('missions.note')}</p>
      </div>
    </section>
  );
}
