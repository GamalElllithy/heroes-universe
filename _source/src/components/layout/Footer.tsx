import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Wordmark } from '@/components/shared/Wordmark';
import { useLang } from '@/i18n';
import { branches } from '@/data/locations';

export function Footer() {
  const { t, L } = useLang();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'ok' | 'err'>('idle');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    setState(ok ? 'ok' : 'err');
    if (ok) setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-[#070910]">
      <img src="/images/city/hero-night-960.webp" alt="" aria-hidden width={960} height={540} loading="lazy" decoding="async"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[280px] w-full object-cover opacity-25" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/70 to-[#070910]" />

      <div className="shell relative py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <Wordmark size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/55">{t('brand.statement')} {t('brand.line')}.</p>

            <form onSubmit={submit} className="mt-8 max-w-md">
              <p className="font-ui text-[11px] uppercase tracking-[0.24em] text-gold">{t('footer.join')}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-ivory/45">{t('footer.joinB')}</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <label className="sr-only" htmlFor="nl">{t('footer.email')}</label>
                <input id="nl" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState('idle'); }}
                  placeholder={t('footer.email')} className="field flex-1" />
                <button type="submit" className="btn btn-primary shrink-0">{t('footer.subscribe')}</button>
              </div>
              {state === 'ok' && <p className="mt-3 font-ui text-xs text-heroblue">{t('footer.subscribed')}</p>}
              {state === 'err' && <p className="mt-3 font-ui text-xs text-herored">{t('footer.errEmail')}</p>}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-2">
            <div>
              <p className="font-ui text-[11px] uppercase tracking-[0.24em] text-ivory/35">{t('footer.explore')}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/65">
                <li><Link className="transition hover:text-ivory" to="/menu">{t('nav.menu')}</Link></li>
                <li><Link className="transition hover:text-ivory" to="/universe">{t('nav.universe')}</Link></li>
                <li><Link className="transition hover:text-ivory" to="/reservations">{t('nav.book')}</Link></li>
                <li><Link className="transition hover:text-ivory" to="/events">{t('nav.events')}</Link></li>
                <li><Link className="transition hover:text-ivory" to="/contact">{t('contact.eyebrow')}</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-ui text-[11px] uppercase tracking-[0.24em] text-ivory/35">{t('footer.visit')}</p>
              <ul className="mt-4 space-y-3 text-sm text-ivory/65">
                {branches.map((b) => (
                  <li key={b.id}>
                    <span className="block text-ivory/85">{L(b.name)}</span>
                    <span className="block text-xs text-ivory/40" dir="ltr">{b.phone}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1 md:col-span-2">
              <p className="font-ui text-[11px] uppercase tracking-[0.24em] text-ivory/35">{t('footer.follow')}</p>
              <p className="mt-4 text-sm text-ivory/65">{t('footer.newsletterNote')}</p>
              <Link to="/menu" className="mt-4 inline-flex items-center gap-1 font-ui text-[11px] uppercase tracking-[0.16em] text-ivory/50 transition hover:text-ivory">
                {t('nav.order')} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-ivory/10 pt-6">
          <div className="flex flex-col gap-2 text-[11px] text-ivory/35 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} HEROES. {t('footer.rights')}</p>
            <p>{t('s2.open')}</p>
          </div>

        </div>
      </div>
    </footer>
  );
}
