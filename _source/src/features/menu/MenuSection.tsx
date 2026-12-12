import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { categories } from '@/data/categories';
import { publicMenu } from '@/data/menu';
import { heroById } from '@/data/characters';
import { SectionHead } from '@/components/shared/SectionHead';
import { MenuItemCard } from './MenuItemCard';
import { SecretMenu } from '@/features/secret/SecretMenu';
import { useLang } from '@/i18n';
import { useHeroPick } from '@/store/hero';
import { cn } from '@/utils/cn';

const norm = (s: string) =>
  s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');

export function MenuSection({ page = false }: { page?: boolean }) {
  const { t, L } = useLang();
  const [cat, setCat] = useState<string>('all');
  const [q, setQ] = useState('');
  const heroId = useHeroPick((s) => s.heroId);
  const hero = heroById(heroId ?? undefined);

  const items = useMemo(() => {
    const query = norm(q.trim());
    return publicMenu.filter((i) => {
      if (cat !== 'all' && i.category !== cat) return false;
      if (!query) return true;
      return norm(i.name.ar).includes(query) || norm(i.name.en).includes(query)
        || norm(i.desc.ar).includes(query) || norm(i.desc.en).includes(query);
    });
  }, [cat, q]);

  const ordered = useMemo(() => {
    if (!hero) return items;
    return [...items].sort((a, b) => Number(b.hero === hero.id) - Number(a.hero === hero.id));
  }, [items, hero]);

  return (
    <section id="menu" className="relative border-t border-ivory/10 bg-ink py-20 md:py-28">
      <div className="shell">
        <SectionHead eyebrow={t('menu.eyebrow')} title={t('menu.title')} sub={t('menu.sub')} />

        <div className="mt-10 flex flex-col gap-4">
          <div className="relative max-w-md">
            <Search size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ivory/35" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('menu.search')}
              className="field !ps-11 !pe-11" aria-label={t('menu.search')} />
            {q && (
              <button onClick={() => setQ('')} aria-label={t('a11y.close')} className="absolute end-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-ivory/50 hover:text-ivory">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <button className="chip shrink-0" data-on={cat === 'all'} onClick={() => setCat('all')}>{t('menu.all')}</button>
            {categories.map((c) => (
              <button key={c.id} className="chip shrink-0" data-on={cat === c.id} onClick={() => setCat(c.id)}>
                {L(c.name)}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <p className="font-ui text-[11px] uppercase tracking-[0.18em] text-ivory/35" aria-live="polite">
              {t('menu.results', { n: ordered.length })}
            </p>
            {hero && (
              <p className="flex items-center gap-2 font-ui text-[10px] uppercase tracking-[0.16em] text-ivory/40">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: hero.colors.accent }} />
                {t('menu.forYouBy', { hero: hero.name })}
              </p>
            )}
          </div>
        </div>

        <div className={cn('mt-8 grid gap-4 sm:grid-cols-2', page ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3')}>
          {ordered.map((item) => (
            <MenuItemCard key={item.id} item={item} pickedBy={hero && item.hero === hero.id ? hero.name : undefined} />
          ))}
        </div>

        {ordered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-ivory/15 p-12 text-center">
            <p className="font-display text-2xl text-ivory/80">{t('menu.emptyT')}</p>
            <p className="mt-2 text-sm text-ivory/45">{t('menu.emptyB')}</p>
          </div>
        )}

        <SecretMenu />
      </div>
    </section>
  );
}
