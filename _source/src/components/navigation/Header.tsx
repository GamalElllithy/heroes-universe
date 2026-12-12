import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { BrandLink } from '@/components/shared/Wordmark';
import { useLang } from '@/i18n';
import { useCart, cartCount } from '@/store/cart';
import { useHeroPick } from '@/store/hero';
import { heroById } from '@/data/characters';
import { cn } from '@/utils/cn';

const links = [
  { key: 'nav.universe', to: '/universe' },
  { key: 'nav.menu', to: '/menu' },
  { key: 'nav.experience', to: '/story' },
  { key: 'nav.events', to: '/events' },
  { key: 'nav.contact', to: '/contact' }
] as const;

export function Header() {
  const { t, lang, setLang } = useLang();
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const [mobile, setMobile] = useState(false);
  const lines = useCart((s) => s.lines);
  const setOpen = useCart((s) => s.setOpen);
  const heroId = useHeroPick((s) => s.heroId);
  const hero = heroById(heroId ?? undefined);
  const count = cartCount(lines);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobile(false); }, [pathname]);

  return (
    <header className={cn('fixed inset-x-0 top-0 z-[70] transition-all duration-500',
      solid ? 'border-b border-ivory/10 bg-ink/90 backdrop-blur-md' : 'bg-transparent')}>
      <div className="shell flex h-[68px] items-center gap-4 md:h-[76px]">
        <BrandLink />

        {hero && (
          <span className="hidden items-center gap-2 rounded-full border border-ivory/12 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-ivory/60 lg:inline-flex">
            <span className="h-2 w-2 rounded-full" style={{ background: hero.colors.accent }} />
            {hero.name}
          </span>
        )}

        <nav className="mx-auto hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.key} to={l.to}
              className="rounded-full px-4 py-2 font-ui text-[12px] uppercase tracking-[0.14em] text-ivory/65 transition hover:bg-ivory/5 hover:text-ivory">
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2 md:ms-0">
          <div className="flex items-center rounded-full border border-ivory/15 p-0.5" role="group" aria-label={t('a11y.lang')}>
            {(['ar', 'en'] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                className={cn('rounded-full px-2.5 py-1 font-ui text-[11px] uppercase tracking-wider transition',
                  lang === l ? 'bg-ivory text-ink' : 'text-ivory/55 hover:text-ivory')}>
                {l === 'ar' ? 'ع' : 'EN'}
              </button>
            ))}
          </div>

          <button onClick={() => setOpen(true)}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory/80 transition hover:border-ivory/45 hover:text-ivory"
            aria-label={`${t('nav.order')} (${count})`}>
            <ShoppingBag size={17} />
            {count > 0 && (
              <span className="absolute -end-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-herored px-1 font-ui text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>

          <Link to="/reservations" className="btn btn-primary hidden !px-5 !py-2.5 md:inline-flex">{t('nav.book')}</Link>

          <button onClick={() => setMobile(true)} className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory md:hidden" aria-label={t('a11y.openMenu')}>
            <MenuIcon size={18} />
          </button>
        </div>
      </div>

      {mobile && (
        <div className="fixed inset-0 z-[80] bg-ink/95 backdrop-blur-xl md:hidden">
          <div className="shell flex h-[68px] items-center justify-between">
            <BrandLink />
            <button onClick={() => setMobile(false)} aria-label={t('a11y.close')} className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15">
              <X size={18} />
            </button>
          </div>
          <nav className="shell mt-6 flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.key} to={l.to} onClick={() => setMobile(false)}
                className="border-b border-ivory/8 py-4 font-display text-3xl uppercase tracking-wide text-ivory/85">
                {t(l.key)}
              </Link>
            ))}
            <Link to="/reservations" onClick={() => setMobile(false)} className="btn btn-primary mt-8 w-full">{t('nav.book')}</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
