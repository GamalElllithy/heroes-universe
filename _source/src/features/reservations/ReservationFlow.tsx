import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import { branches } from '@/data/locations';
import { events } from '@/data/events';
import { useLang } from '@/i18n';
import { cn } from '@/utils/cn';

const SLOTS = ['13:00', '14:30', '16:00', '17:30', '19:00', '20:30', '22:00'];

export function ReservationFlow() {
  const { t, L, lang } = useLang();
  const [params] = useSearchParams();
  const eventId = params.get('event');
  const event = events.find((e) => e.id === eventId);

  const [step, setStep] = useState(1);
  const [branch, setBranch] = useState(branches[0].id);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [code, setCode] = useState('');

  const days = useMemo(() => {
    const base = new Date();
    return Array.from({ length: 10 }, (_, i) => {
      const d = new Date(base.getTime() + i * 86400000);
      return {
        iso: d.toISOString().slice(0, 10),
        wd: new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'short' }).format(d),
        num: d.getDate(),
        mon: new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { month: 'short' }).format(d)
      };
    });
  }, [lang]);

  const confirm = () => {
    const next: Record<string, string> = {};
    if (!day || !time) next.date = t('res.err.date');
    if (name.trim().length < 2) next.name = t('res.err.name');
    if (!/^01\d{9}$/.test(phone.trim())) next.phone = t('res.err.phone');
    setErrors(next);
    if (Object.keys(next).length) return;
    setCode(`HR-${Math.floor(1000 + Math.random() * 9000)}`);
    setStep(3);
  };

  const branchName = L(branches.find((b) => b.id === branch)!.name);
  const dayLabel = day ? days.find((d) => d.iso === day) : undefined;

  return (
    <div className="mx-auto w-full max-w-3xl">
      <ol className="mb-8 flex items-center gap-2">
        {[t('res.step1'), t('res.step2'), t('res.step3')].map((label, i) => {
          const n = i + 1;
          const done = step > n;
          const on = step === n;
          return (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-full border font-ui text-xs transition',
                done ? 'border-heroblue bg-heroblue text-white' : on ? 'border-ivory bg-ivory text-ink' : 'border-ivory/20 text-ivory/40')}>
                {done ? <Check size={14} /> : n}
              </span>
              <span className={cn('hidden font-ui text-[11px] uppercase tracking-[0.14em] sm:block', on ? 'text-ivory' : 'text-ivory/35')}>{label}</span>
              {n < 3 && <span className="h-px flex-1 bg-ivory/10" />}
            </li>
          );
        })}
      </ol>

      {event && step === 1 && (
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/40 px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.16em] text-gold">
          {t('res.event')}: {L(event.title)}
        </p>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <p className="label">{t('res.branch')}</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {branches.map((b) => (
                <button key={b.id} onClick={() => setBranch(b.id)} className={cn('rounded-xl border p-3 text-start transition',
                  branch === b.id ? 'border-ivory/60 bg-ivory/5' : 'border-ivory/12 hover:border-ivory/30')}>
                  <span className="block font-display text-sm uppercase tracking-wide text-ivory">{L(b.name)}</span>
                  <span className="mt-0.5 block font-ui text-[10px] uppercase tracking-[0.14em] text-ivory/40">{L(b.hours)}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="label">{t('res.date')}</p>
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
              {days.map((d) => (
                <button key={d.iso} onClick={() => { setDay(d.iso); setErrors({}); }}
                  className={cn('flex w-16 shrink-0 flex-col items-center rounded-xl border py-2 transition',
                    day === d.iso ? 'border-ivory bg-ivory text-ink' : 'border-ivory/12 text-ivory/70 hover:border-ivory/35')}>
                  <span className="font-ui text-[9px] uppercase tracking-[0.12em] opacity-70">{d.wd}</span>
                  <span className="font-display text-lg leading-tight">{d.num}</span>
                  <span className="font-ui text-[9px] opacity-60">{d.mon}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="label">{t('res.time')}</p>
            <div className="flex flex-wrap gap-2">
              {SLOTS.map((s) => (
                <button key={s} onClick={() => { setTime(s); setErrors({}); }}
                  className={cn('rounded-lg border px-3 py-2 font-ui text-xs transition',
                    time === s ? 'border-ivory bg-ivory text-ink' : 'border-ivory/12 text-ivory/70 hover:border-ivory/35')} dir="ltr">
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <p className="label !mb-0">{t('res.guests')}</p>
            <div className="flex items-center gap-2 rounded-full border border-ivory/15 p-1">
              <button onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="minus" className="grid h-8 w-8 place-items-center rounded-full text-ivory/70 hover:bg-ivory/10">−</button>
              <span className="w-8 text-center font-ui text-sm">{guests}</span>
              <button onClick={() => setGuests((g) => Math.min(12, g + 1))} aria-label="plus" className="grid h-8 w-8 place-items-center rounded-full text-ivory/70 hover:bg-ivory/10">+</button>
            </div>
            <span className="font-ui text-[11px] text-ivory/40">{guests === 1 ? t('res.guest1') : t('res.guestsN', { n: guests })}</span>
          </div>

          {errors.date && <p className="text-[12px] text-herored">{errors.date}</p>}

          <button onClick={() => { if (!day || !time) { setErrors({ date: t('res.err.date') }); return; } setStep(2); }} className="btn btn-primary w-full">
            {t('res.next')}
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <div>
            <label className="label" htmlFor="res-name">{t('res.name')}</label>
            <input id="res-name" className="field" value={name} onChange={(e) => setName(e.target.value)} />
            {errors.name && <p className="mt-1 text-[11px] text-herored">{errors.name}</p>}
          </div>
          <div>
            <label className="label" htmlFor="res-phone">{t('res.phone')}</label>
            <input id="res-phone" className="field" dir="ltr" inputMode="tel" value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))} />
            {errors.phone && <p className="mt-1 text-[11px] text-herored">{errors.phone}</p>}
          </div>
          <div className="rounded-xl border border-ivory/10 p-4 text-[12px] text-ivory/50">
            {branchName} · {dayLabel ? `${dayLabel.wd} ${dayLabel.num} ${dayLabel.mon}` : ''} · {time} · {guests === 1 ? t('res.guest1') : t('res.guestsN', { n: guests })}
          </div>
          <div className="flex gap-2">
            <button onClick={() => setStep(1)} className="btn btn-ghost !px-4" aria-label={t('res.back')}><ArrowLeft size={15} className="rtl:-scale-x-100" /></button>
            <button onClick={confirm} className="btn btn-primary flex-1">{t('res.confirm')}</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-heroblue/15 text-heroblue"><Check size={26} /></span>
          <h2 className="display mt-5 text-3xl text-ivory">{t('res.done')}</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ivory/50">{t('res.doneB')}</p>

          <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-ivory/12 p-5 text-start">
            <p className="flex items-center justify-between">
              <span className="label !mb-0">{t('res.code')}</span>
              <span className="font-display text-xl text-ivory">{code}</span>
            </p>
            <dl className="mt-4 space-y-2 border-t border-ivory/10 pt-4 text-[12px] text-ivory/50">
              <div className="flex justify-between"><dt>{t('res.branch')}</dt><dd className="text-ivory/85">{branchName}</dd></div>
              <div className="flex justify-between"><dt>{t('res.date')}</dt><dd className="text-ivory/85">{dayLabel ? `${dayLabel.wd} ${dayLabel.num} ${dayLabel.mon}` : ''}</dd></div>
              <div className="flex justify-between"><dt>{t('res.time')}</dt><dd className="text-ivory/85">{time}</dd></div>
              <div className="flex justify-between"><dt>{t('res.guests')}</dt><dd className="text-ivory/85">{guests === 1 ? t('res.guest1') : t('res.guestsN', { n: guests })}</dd></div>
              <div className="flex justify-between"><dt>{t('res.name')}</dt><dd className="text-ivory/85">{name}</dd></div>
            </dl>
          </div>

          <button onClick={() => { setStep(1); setCode(''); setName(''); setPhone(''); setDay(null); setTime(null); }}
            className="btn btn-ghost mt-6">{t('res.again')}</button>
          <p className="mt-4 text-[11px] text-ivory/25">{t('res.note')}</p>
        </div>
      )}
    </div>
  );
}
