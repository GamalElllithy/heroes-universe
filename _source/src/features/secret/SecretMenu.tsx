import { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { secretMenu } from '@/data/menu';
import { useLang } from '@/i18n';
import { money } from '@/utils/format';
import { useCart } from '@/store/cart';
import { Reveal } from '@/components/animations/Reveal';

const CODE = 'NOVA';

export function SecretMenu() {
  const { t, L, lang } = useLang();
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);
  const [wrong, setWrong] = useState(false);
  const add = useCart((s) => s.add);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim().toUpperCase() === CODE) { setOpen(true); setWrong(false); }
    else setWrong(true);
  };

  return (
    <Reveal className="mt-16 overflow-hidden rounded-3xl border border-ivory/10 bg-[#0A0D14]">
      <div className="grid gap-8 p-6 md:grid-cols-[1fr_1.1fr] md:p-10">
        <div>
          <p className="eyebrow">{t('secret.title')}</p>
          <h3 className="display title-md mt-4 text-ivory">{open ? t('secret.ok') : t('secret.title')}</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/50">{t('secret.sub')}</p>
          {!open && (
            <form onSubmit={submit} className="mt-6 flex max-w-sm flex-col gap-2 sm:flex-row">
              <label className="sr-only" htmlFor="secret-code">{t('secret.ph')}</label>
              <input id="secret-code" value={value} onChange={(e) => { setValue(e.target.value); setWrong(false); }}
                placeholder={t('secret.ph')} className="field flex-1 uppercase tracking-[0.2em]" />
              <button type="submit" className="btn btn-primary shrink-0">
                <Unlock size={14} /> {t('secret.unlock')}
              </button>
            </form>
          )}
          {wrong && <p className="mt-3 font-ui text-xs text-herored">{t('secret.wrong')}</p>}
          {!open && <p className="mt-3 font-ui text-[10px] uppercase tracking-[0.18em] text-ivory/25">{t('secret.hint')}</p>}
        </div>

        <ul className="grid gap-3">
          {secretMenu.map((item) => (
            <li key={item.id} className="flex items-center gap-4 rounded-2xl border border-ivory/8 bg-graphite/50 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ivory/12 text-ivory/40">
                {open ? <Unlock size={15} /> : <Lock size={15} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base uppercase tracking-wide text-ivory/90">{open ? L(item.name) : '•••••'}</p>
                <p className="truncate text-xs text-ivory/40">{open ? L(item.desc) : t('secret.locked')}</p>
              </div>
              <span className="font-ui text-sm text-ivory/70">{open ? money(item.price, lang) : '•••'}</span>
              {open && (
                <button onClick={() => add({ id: item.id, qty: 1, options: [], unit: item.price })}
                  className="btn btn-ghost !px-3 !py-2 !text-[10px]">{t('menu.add')}</button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
