export type Lang = 'ar' | 'en';
export interface Localized { ar: string; en: string }
export type CategoryId = 'burgers' | 'pizza' | 'mains' | 'sides' | 'sweets' | 'energy' | 'shakes';

export interface Hero {
  id: string;
  index: string;
  name: string;
  role: Localized;
  tagline: Localized;
  story: Localized;
  traits: Localized[];
  colors: { accent: string; secondary: string };
  signatureMeal: string;
  signatureDrink: string;
  art: string;
}

export interface MenuOption { id: string; label: Localized; price: number }

export interface MenuItem {
  id: string;
  category: CategoryId;
  name: Localized;
  desc: Localized;
  ingredients: Localized;
  price: number;
  hero?: string;
  tags: string[];
  options: string[];
  /** Real photography drops in here. null = generated art is used. */
  photo: string | null;
  art: string;
  secret?: boolean;
}

export interface Category { id: CategoryId; name: Localized; note: Localized; art: string }

export interface CartLine { key: string; id: string; qty: number; options: string[]; unit: number }

export interface EventItem {
  id: string;
  title: Localized;
  when: Localized;
  desc: Localized;
  detail: Localized;
  entry: Localized;
  art: string;
}

export interface Branch {
  id: string;
  name: Localized;
  hours: Localized;
  phone: string;
  tags: Localized[];
}

export interface StoryChapter { n: string; title: Localized; body: Localized }
export interface GalleryShot { src: string; caption: Localized; tall?: boolean }
