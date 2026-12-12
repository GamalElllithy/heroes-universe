import { useState } from 'react';
import { Phone, Clock, Send } from 'lucide-react';
import { branches } from '@/data/locations';
import { useLang } from '@/i18n';

export function ContactPage() {
  const { t, L } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  return (
    <div className="pt-[68px] md:pt-[76px]">
      <div className="shell grid gap-12 py-14 md:grid-cols-2 md:py-20">
        <div>
          <p className="eyebrow">{t('contact.eyebrow')}</p>
          <h1 className="display title-lg mt-4 text-ivory">{t('contact.title')}</h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/50">{t('contact.sub')}</p>
          <ul className="mt-8 space-y-4 text-sm text-ivory/60">
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 text-ivory/30" /><span dir="ltr">{branches[0].phone}</span></li>
            <li className="flex gap-3"><Clock size={16} className="mt-0.5 text-ivory/30" />{L(branches[0].hours)}</li>
          </ul>
          <a href={`https://wa.me/201069770082?text=${encodeURIComponent(t('contact.wa'))}`} target="_blank" rel="noopener" className="btn btn-primary mt-8">
            {t('contact.wa')}
          </a>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="panel rounded-3xl p-6 md:p-8">
          <p className="label">{t('contact.form')}</p>
          <div className="mt-4 space-y-3">
            <input className="field" placeholder={t('contact.name')} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className="field" dir="ltr" placeholder={t('contact.phone')} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            <textarea className="field min-h-[120px] resize-none" placeholder={t('contact.message')} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          </div>
          <button type="submit" className="btn btn-primary mt-4 w-full"><Send size={15} className="rtl:-scale-x-100" />{t('contact.send')}</button>
          {sent && <p className="mt-3 text-[12px] text-heroblue">{t('contact.sent')}</p>}
        </form>
      </div>
    </div>
  );
}
