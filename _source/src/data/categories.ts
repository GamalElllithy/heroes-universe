import type { Category } from '@/types';

export const categories: Category[] = [
  { id: 'burgers', name: { ar: 'برجر الأبطال', en: 'Hero Burgers' }, note: { ar: 'سماش على الحديد', en: 'Smashed on steel' }, art: '/images/food/p-pulse-smash.webp' },
  { id: 'pizza', name: { ar: 'بيتزا القوة', en: 'Power Pizza' }, note: { ar: 'فرن حجري', en: 'Stone oven' }, art: '/images/food/p-nova-pepperoni.webp' },
  { id: 'mains', name: { ar: 'المهام الكبيرة', en: 'Main Missions' }, note: { ar: 'على الفحم', en: 'Over charcoal' }, art: '/images/food/p-sentinel-platter.webp' },
  { id: 'sides', name: { ar: 'مهام جانبية', en: 'Side Quests' }, note: { ar: 'للمشاركة', en: 'Made to share' }, art: '/images/food/p-pulse-fries.webp' },
  { id: 'sweets', name: { ar: 'حلويات خارقة', en: 'Super Sweets' }, note: { ar: 'من المطبخ', en: 'From the pastry bench' }, art: '/images/food/p-molten-core.webp' },
  { id: 'energy', name: { ar: 'معمل الطاقة', en: 'Energy Lab' }, note: { ar: 'قهوة من تحميصنا', en: 'Our own roast' }, art: '/images/food/p-spanish-latte.webp' },
  { id: 'shakes', name: { ar: 'شيك التوقيع', en: 'Signature Shakes' }, note: { ar: 'بارد وكثيف', en: 'Cold and thick' }, art: '/images/food/p-pulse-shake.webp' }
];

export const categoryById = (id: string) => categories.find(c => c.id === id);
