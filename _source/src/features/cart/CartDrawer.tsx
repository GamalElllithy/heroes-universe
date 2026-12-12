import { useMemo, useState } from 'react';
import { Minus, Plus, Trash2, ArrowLeft, Check } from 'lucide-react';
import { Drawer } from '@/components/ui/Drawer';
import { useCart, cartTotal } from '@/store/cart';
import { menuItemById, optionById } from '@/data/menu';
import { useLang } from '@/i18n';
import { money } from '@/utils/format';

type Step = 'cart' | 'details' | 'done';
const DELIVERY_FEE = 35;

export function CartDrawer() {
  const { t, L, lang } = useLang();
  const { lines, open, setOpen, setQty, remove, clear } = useCart();
  const [step, setStep] = useState<Step>('cart');
  const [mode, setMode] = useState<'delivery' | 'pickup'>('delivery');
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderNo, setOrderNo] = useState('');

  const subtotal = useMemo(() => cartTotal(lines), [lines]);
  const fee = mode === 'delivery' ? DELIVERY_FEE : 0;
  const total = subtotal + fee;

  const close = () => { setOpen(false); if (step === 'done') { setStep('cart'); } };

  const place = () => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = t('checkout.err.name');
    if (!/^01\d{9}$/.test(form.phone.trim())) next.phone = t('checkout.err.phone');
    if (mode === 'delivery' && form.address.trim().length < 8) next.address = t('checkout.err.address');
    setErrors(next);
    if (Object.keys(next).length) return;
    setOrderNo(`NV-${Math.floor(1000 + Math.random() * 9000)}`);
    setStep('done');
    clear();
  };

  return (
    <Drawer open={open} onClose={close} label={t('cart.title')}>
      <header className="border-b border-ivory/10 py-5 pe-6 ps-16">
        <p className="font-ui text-[10px] uppercase tracking-[0.24em] text-ivory/35">{t('brand.name')}</p>
        <h2 className="display mt-1 text-2xl text-ivory">
          {step === 'cart' ? t('cart.title') : step === 'details' ? t('checkout.title') : t('checkout.done')}
        </h2>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-5">
        {step === 'cart' && (
          lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-xl text-ivory/80">{t('cart.empty')}</p>
              <p className="mt-2 text-sm text-ivory/40">{t('cart.emptyB')}</p>
              <button onClick={close} className="btn btn-ghost mt-6">{t('cart.browse')}</button>
            </div>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => {
                const item = menuItemById(line.id);
                if (!item) return null;
                return (
                  <li key={line.key} className="flex gap-3 border-b border-ivory/8 pb-4">
                    <img src={item.photo ?? item.art} alt="" width={128} height={128} loading="lazy" decoding="async"
                      className="h-16 w-16 shrink-0 rounded-xl border border-ivory/10 bg-graphite object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm uppercase tracking-wide text-ivory">{L(item.name)}</p>
                      {line.options.length > 0 && (
                        <p className="mt-0.5 text-[11px] text-ivory/40">
                          {line.options.map((o) => L(optionById(o)?.label ?? { ar: '', en: '' })).join(' · ')}
                        </p>
                      )}
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex items-center gap-1 rounded-full border border-ivory/15 p-0.5">
                          <button onClick={() => setQty(line.key, line.qty - 1)} aria-label="minus" className="grid h-7 w-7 place-items-center rounded-full text-ivory/70 hover:bg-ivory/10"><Minus size={12} /></button>
                          <span className="w-5 text-center font-ui text-xs">{line.qty}</span>
                          <button onClick={() => setQty(line.key, line.qty + 1)} aria-label="plus" className="grid h-7 w-7 place-items-center rounded-full text-ivory/70 hover:bg-ivory/10"><Plus size={12} /></button>
                        </div>
                        <button onClick={() => remove(line.key)} className="ms-auto text-ivory/30 hover:text-herored" aria-label={t('cart.remove')}><Trash2 size={14} /></button>
                        <span className="font-ui text-sm text-ivory/80">{money(line.unit * line.qty, lang)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )
        )}

        {step === 'details' && (
          <div className="space-y-5">
            <div>
              <p className="label">{t('checkout.how')}</p>
              <div className="grid grid-cols-2 gap-2">
                {(['delivery', 'pickup'] as const).map((m) => (
                  <button key={m} onClick={() => setMode(m)} className="chip justify-center" data-on={mode === m}>
                    {t(m === 'delivery' ? 'checkout.delivery' : 'checkout.pickup')}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label" htmlFor="co-name">{t('checkout.name')}</label>
              <input id="co-name" className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {errors.name && <p className="mt-1 text-[11px] text-herored">{errors.name}</p>}
            </div>
            <div>
              <label className="label" htmlFor="co-phone">{t('checkout.phone')}</label>
              <input id="co-phone" className="field" dir="ltr" inputMode="tel" value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 11) })} />
              {errors.phone && <p className="mt-1 text-[11px] text-herored">{errors.phone}</p>}
            </div>
            {mode === 'delivery' && (
              <div>
                <label className="label" htmlFor="co-addr">{t('checkout.address')}</label>
                <input id="co-addr" className="field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                {errors.address && <p className="mt-1 text-[11px] text-herored">{errors.address}</p>}
              </div>
            )}
            <div>
              <label className="label" htmlFor="co-notes">{t('checkout.notes')}</label>
              <textarea id="co-notes" rows={2} className="field resize-none" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </div>
            <p className="rounded-xl border border-ivory/10 p-3 text-[11px] text-ivory/40">{t(mode === 'delivery' ? 'checkout.pay' : 'checkout.payPickup')}</p>
          </div>
        )}

        {step === 'done' && (
          <div className="py-10 text-center">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-heroblue/15 text-heroblue"><Check size={26} /></span>
            <p className="mt-5 font-display text-xl text-ivory">{t('checkout.done')}</p>
            <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-ivory/45">{t('checkout.doneB')}</p>
            <div className="mx-auto mt-6 max-w-xs rounded-xl border border-ivory/10 p-4 text-start">
              <p className="flex justify-between text-[12px] text-ivory/50"><span>{t('checkout.orderNo')}</span><span className="font-ui text-ivory">{orderNo}</span></p>
              <p className="mt-2 flex justify-between text-[12px] text-ivory/50"><span>{t('checkout.eta')}</span><span className="font-ui text-ivory">{t(mode === 'delivery' ? 'checkout.etaDelivery' : 'checkout.etaPickup')}</span></p>
            </div>
            <button onClick={close} className="btn btn-primary mt-6 w-full">{t('cart.browse')}</button>
          </div>
        )}
      </div>

      {step !== 'done' && lines.length > 0 && (
        <footer className="border-t border-ivory/10 px-6 py-5">
          <dl className="space-y-1.5 text-[13px] text-ivory/50">
            <div className="flex justify-between"><dt>{t('cart.subtotal')}</dt><dd className="font-ui text-ivory/80">{money(subtotal, lang)}</dd></div>
            <div className="flex justify-between"><dt>{t('cart.delivery')}</dt><dd className="font-ui text-ivory/80">{fee === 0 ? '—' : money(fee, lang)}</dd></div>
            <div className="flex justify-between border-t border-ivory/10 pt-2 text-ivory"><dt>{t('cart.total')}</dt><dd className="font-ui">{money(total, lang)}</dd></div>
          </dl>
          <div className="mt-4 flex gap-2">
            {step === 'details' && (
              <button onClick={() => setStep('cart')} className="btn btn-ghost !px-4" aria-label={t('checkout.back')}>
                <ArrowLeft size={15} className="rtl:-scale-x-100" />
              </button>
            )}
            <button onClick={() => (step === 'cart' ? setStep('details') : place())} className="btn btn-primary flex-1">
              {step === 'cart' ? t('cart.checkout') : t('checkout.place')}
            </button>
          </div>
        </footer>
      )}
    </Drawer>
  );
}
