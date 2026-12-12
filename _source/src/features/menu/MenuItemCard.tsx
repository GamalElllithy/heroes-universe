import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import type { MenuItem } from '@/types';
import { useLang } from '@/i18n';
import type { DictKey } from '@/i18n/dict';
import { money } from '@/utils/format';
import { useUI } from '@/store/ui';
import { useCart } from '@/store/cart';
import { Ticks } from '@/components/ui/Ticks';
import { cn } from '@/utils/cn';

const tagKey = (tag: string) => `menu.tag.${tag}` as DictKey;

export function MenuItemCard({ item, pickedBy }: { item: MenuItem; pickedBy?: string }) {
  const { t, L, lang } = useLang();
  const openProduct = useUI((s) => s.openProduct);
  const add = useCart((s) => s.add);
  const [justAdded, setJustAdded] = useState(false);

  const quickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    add({ id: item.id, qty: 1, options: [], unit: item.price });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-ivory/10 bg-graphite/60 transition duration-500 hover:border-ivory/25">
      <button onClick={() => openProduct(item.id)} className="block w-full text-start" aria-label={`${L(item.name)} — ${t('menu.details')}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img src={item.photo ?? item.art} alt={L(item.name)} loading="lazy" width={800} height={600}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]" />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent opacity-90" />
          <Ticks className="text-ivory" />
          <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
            {item.tags.filter((x) => x !== 'secret').map((tag) => (
              <span key={tag} className="rounded-full border border-ivory/15 bg-ink/70 px-2.5 py-1 font-ui text-[9px] uppercase tracking-[0.12em] text-ivory/75 backdrop-blur">
                {t(tagKey(tag))}
              </span>
            ))}
          </div>
        </div>
      </button>

      <div className="relative p-4 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg uppercase tracking-wide text-ivory">{L(item.name)}</h3>
          <span className="shrink-0 font-ui text-sm text-ivory/80">{money(item.price, lang)}</span>
        </div>
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ivory/45">{L(item.desc)}</p>
        {pickedBy && (
          <p className="mt-3 font-ui text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
            {t('menu.forYouBy', { hero: pickedBy })}
          </p>
        )}
        <div className="mt-4 flex items-center gap-2">
          <button onClick={() => openProduct(item.id)} className="btn btn-ghost !px-4 !py-2.5 !text-[11px]">{t('menu.details')}</button>
          <button onClick={quickAdd} className={cn('btn ms-auto !px-4 !py-2.5 !text-[11px]', justAdded ? 'btn-ghost' : 'btn-primary')}>
            {justAdded ? <><Check size={13} /> {t('menu.added')}</> : <><Plus size={13} /> {t('menu.add')}</>}
          </button>
        </div>
      </div>
    </article>
  );
}
