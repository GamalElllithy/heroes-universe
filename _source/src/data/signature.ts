import type { Localized } from '@/types';

/** The three plates that carry scene 04. Names and prices come from the real menu. */
export interface SignatureProduct {
  id: string;
  menuId: string;
  index: string;
  kicker: Localized;
  line: Localized;
  accent: string;
}

export const signature: SignatureProduct[] = [
  {
    id: 'burger',
    menuId: 'pulse-smash',
    index: '01',
    kicker: { ar: 'من الفحم', en: 'OFF THE CHARCOAL' },
    line: { ar: 'قرصين سماش، شيدر سايح، وبيكون مقرمش على خبز بريوش محمّص.', en: 'Two smashed patties, molten cheddar and crisp bacon on toasted brioche.' },
    accent: '#E53935'
  },
  {
    id: 'pizza',
    menuId: 'nova-pepperoni',
    index: '02',
    kicker: { ar: 'من الفرن الحجري', en: 'STONE OVEN' },
    line: { ar: 'عجينة مخمرة ٤٨ ساعة، بيبروني بيف، وصلصة مطبوخة ببطء.', en: '48-hour fermented dough, beef pepperoni and slow-cooked tomato.' },
    accent: '#D5A34A'
  },
  {
    id: 'shake',
    menuId: 'forge-shake',
    index: '03',
    kicker: { ar: 'من البار', en: 'FROM THE BAR' },
    line: { ar: 'كراميل مملح، بسكوت مفتّت، وكريمة مخفوقة فوق.', en: 'Salted caramel, biscuit crumb and whipped cream on top.' },
    accent: '#2788E8'
  }
];
