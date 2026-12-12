import type { Branch } from '@/types';

/** The three HEROES houses. Hours and phone only: no street, area or map anywhere. */
export const branches: Branch[] = [
  {
    id: 'hq', name: { ar: 'مقر نوفا سيتي', en: 'NOVA CITY HQ' },
    hours: { ar: 'كل يوم · ٩ الصبح – ٢ بالليل', en: 'Daily · 9 AM – 2 AM' },
    phone: '+201069770082',
    tags: [{ ar: 'سطوح', en: 'Rooftop' }, { ar: 'مطبخ مفتوح', en: 'Open kitchen' }, { ar: 'بار قهوة', en: 'Coffee bar' }]
  },
  {
    id: 'forge', name: { ar: 'الورشة', en: 'THE FORGE' },
    hours: { ar: 'كل يوم · ١٢ الظهر – ١ بالليل', en: 'Daily · 12 PM – 1 AM' },
    phone: '+201069770082',
    tags: [{ ar: 'فرن حجري', en: 'Stone oven' }, { ar: 'للعائلات', en: 'Family room' }]
  },
  {
    id: 'outpost', name: { ar: 'نقطة سينتينل', en: 'SENTINEL OUTPOST' },
    hours: { ar: 'كل يوم · ١٠ الصبح – ١٢ بالليل', en: 'Daily · 10 AM – 12 AM' },
    phone: '+201069770082',
    tags: [{ ar: 'توصيل', en: 'Delivery' }, { ar: 'ترابيزات خارجية', en: 'Outdoor tables' }]
  }
];
