import type { Lang } from '@/types';

/** EGP prices, Arabic keeps western digits (what Egyptian menus actually print). */
export const money = (n: number, lang: Lang) =>
  lang === 'ar' ? `${n.toLocaleString('en-US')} ج.م` : `EGP ${n.toLocaleString('en-US')}`;

export const moneyShort = (n: number, lang: Lang) =>
  lang === 'ar' ? `${n.toLocaleString('en-US')}` : n.toLocaleString('en-US');
