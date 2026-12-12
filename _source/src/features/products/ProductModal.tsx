import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { useUI } from '@/store/ui';
import { useCart } from '@/store/cart';
import { menuItemById, optionById } from '@/data/menu';
import { heroById } from '@/data/characters';
import { useLang } from '@/i18n';
import { money } from '@/utils/format';

export function ProductModal() {
  const { t, L, lang } = useLang();
  const productId = useUI((s) => s.productId);
  const openProduct = useUI((s) => s.openProduct);
  const add = useCart((s) => s.add);
  const [qty, setQty] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);

  const item = productId ? menuItemById(productId) : undefined;

  useEffect(() => { setQty(1); setPicked([]); }, [productId]);

  const total = useMemo(() => {
    if (!item) return 0;
    const extra = picked.reduce((a, id) => a + (optionById(id)?.price ?? 0), 0);
    return (item.price + extra) * qty;
  }, [item, picked, qty]);

  if (!item) return null;
  const hero = heroById(item.hero);

  return (
    <Modal open={Boolean(productId)} onClose={() => openProduct(null)} label={L(item.name)} className="max-w-3xl">
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-[4/3] md:aspect-auto md:h-full">
          <img src={item.photo ?? item.art} alt={L(item.name)} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C1017] via-transparent to-transparent md:bg-gradient-to-r" />
        </div>
        <div className="p-6 md:p-8">
          <p className="font-ui text-[10px] uppercase tracking-[0.2em] text-ivory/40">{hero ? hero.name : t('menu.eyebrow')}</p>
          <h3 className="display mt-2 text-2xl text-ivory md:text-3xl">{L(item.name)}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ivory/55">{L(item.desc)}</p>

          <div className="mt-5">
            <p className="label">{t('product.ingredients')}</p>
            <p className="text-[13px] leading-relaxed text-ivory/45">{L(item.ingredients)}</p>
          </div>

          <div className="mt-5">
            <p className="label">{t('product.story')}</p>
            <ol className="space-y-2">
              {[
                [t('product.story1'), `${L(item.name)} — ${hero ? L(hero.tagline) : ''}`],
                [t('product.story2'), L(item.ingredients)],
                [t('product.story3'), L(item.desc)]
              ].map(([k, v]) => (
                <li key={k} className="flex gap-3 text-[12px] leading-relaxed text-ivory/45">
                  <span className="shrink-0 font-ui text-[9px] uppercase tracking-[0.16em] text-ivory/25">{k}</span>
                  <span>{v}</span>
                </li>
              ))}
            </ol>
          </div>

          {item.options.length > 0 && (
            <div className="mt-5">
              <p className="label">{t('product.extras')}</p>
              <div className="flex flex-wrap gap-2">
                {item.options.map((id) => {
                  const opt = optionById(id);
                  if (!opt) return null;
                  const on = picked.includes(id);
                  return (
                    <button key={id} onClick={() => setPicked((p) => (on ? p.filter((x) => x !== id) : [...p, id]))}
                      className="chip" data-on={on}>
                      {L(opt.label)} <span className="opacity-60">+{opt.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between border-t border-ivory/10 pt-5">
            <div className="flex items-center gap-3">
              <span className="label !mb-0">{t('product.qty')}</span>
              <div className="flex items-center gap-1 rounded-full border border-ivory/15 p-1">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="minus" className="grid h-8 w-8 place-items-center rounded-full text-ivory/70 hover:bg-ivory/10"><Minus size={14} /></button>
                <span className="w-7 text-center font-ui text-sm">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="plus" className="grid h-8 w-8 place-items-center rounded-full text-ivory/70 hover:bg-ivory/10"><Plus size={14} /></button>
              </div>
            </div>
            <div className="text-end">
              <p className="label !mb-0">{t('product.total')}</p>
              <p className="font-display text-xl text-ivory">{money(total, lang)}</p>
            </div>
          </div>

          <button className="btn btn-primary mt-5 w-full"
            onClick={() => {
              add({ id: item.id, qty, options: picked, unit: item.price + picked.reduce((a, id) => a + (optionById(id)?.price ?? 0), 0) });
              openProduct(null);
            }}>
            {t('product.add')}
          </button>
        </div>
      </div>
    </Modal>
  );
}
