import type { Hero } from '@/types';

/** Six original heroes. No Marvel/DC characters, names or marks anywhere. */
export const heroes: Hero[] = [
  {
    id: 'pulse', index: '01', name: 'THE PULSE',
    role: { ar: 'الطاقة والسرعة', en: 'Energy & Speed' },
    tagline: { ar: 'أسرع نبضة في المدينة', en: 'The fastest beat in the city' },
    story: {
      ar: 'أسرع بطل في نوفا سيتي. بيشتغل على إسبريسو دوبل، وبيقطع المدينة قبل ما حد يفتح عينه.',
      en: 'The fastest hero in NOVA CITY. Runs on double espresso and crosses town before the city opens its eyes.'
    },
    traits: [{ ar: 'سرعة', en: 'Speed' }, { ar: 'نبض', en: 'Pulse' }, { ar: 'طاقة', en: 'Energy' }],
    colors: { accent: '#E53935', secondary: '#2788E8' },
    signatureMeal: 'pulse-smash', signatureDrink: 'spanish-latte', art: '/images/characters/pulse.svg'
  },
  {
    id: 'forge', index: '02', name: 'THE FORGE',
    role: { ar: 'الابتكار والتكنولوجيا', en: 'Innovation & Technology' },
    tagline: { ar: 'كل وصفة بتتولد في الورشة', en: 'Every recipe is built in the workshop' },
    story: {
      ar: 'بيصنع أدوات الأبطال في ورشة تحت الجسر. مفيش طبق بيخرج من المطبخ قبل ما يعدّي على طاولته.',
      en: 'Builds the heroes\' gear in a workshop under the bridge. Nothing leaves the kitchen before it passes his bench.'
    },
    traits: [{ ar: 'ابتكار', en: 'Craft' }, { ar: 'نار', en: 'Fire' }, { ar: 'دقة', en: 'Precision' }],
    colors: { accent: '#C97B3C', secondary: '#D5A34A' },
    signatureMeal: 'forge-double', signatureDrink: 'v60', art: '/images/characters/forge.svg'
  },
  {
    id: 'sentinel', index: '03', name: 'THE SENTINEL',
    role: { ar: 'الشجاعة والحماية', en: 'Courage & Protection' },
    tagline: { ar: 'بيقف في آخر الطابور', en: 'Stands at the back of the queue' },
    story: {
      ar: 'الحامي. آخر واحد بيسيب المكان، عشان يتأكد إن كل واحد خد حقه. وطلبه دايمًا لشخصين.',
      en: 'The guardian. The last one to leave, making sure everyone got theirs. His order is always for two.'
    },
    traits: [{ ar: 'حماية', en: 'Guard' }, { ar: 'ثبات', en: 'Steady' }, { ar: 'شرف', en: 'Honour' }],
    colors: { accent: '#3E5480', secondary: '#C9D1DC' },
    signatureMeal: 'sentinel-platter', signatureDrink: 'turkish-core', art: '/images/characters/sentinel.svg'
  },
  {
    id: 'orbit', index: '04', name: 'THE ORBIT',
    role: { ar: 'الاستكشاف والفضاء', en: 'Exploration & Space' },
    tagline: { ar: 'بيرجع دايمًا بحكاية', en: 'Always comes back with a story' },
    story: {
      ar: 'بيدور حول المدينة وبيسافر لمسافات بعيدة، وبيرجع يقعد على طاولة السطوح.',
      en: 'Circles the city and travels far, then lands back on the rooftop table.'
    },
    traits: [{ ar: 'استكشاف', en: 'Explore' }, { ar: 'مدى', en: 'Range' }, { ar: 'فضاء', en: 'Space' }],
    colors: { accent: '#7C4DFF', secondary: '#2788E8' },
    signatureMeal: 'orbit-ribs', signatureDrink: 'orbit-shake', art: '/images/characters/orbit.svg'
  },
  {
    id: 'wildcard', index: '05', name: 'THE WILDCARD',
    role: { ar: 'المرونة والمغامرة', en: 'Flexibility & Adventure' },
    tagline: { ar: 'محدش عارف هو مين', en: 'Nobody knows who he is' },
    story: {
      ar: 'محدش عرف يمسكه منين، والكل بيحبه. بيطلب حاجة مختلفة كل مرة.',
      en: 'Nobody has ever pinned him down, and everybody loves him. Orders something different every time.'
    },
    traits: [{ ar: 'مرونة', en: 'Flex' }, { ar: 'مغامرة', en: 'Risk' }, { ar: 'حظ', en: 'Luck' }],
    colors: { accent: '#2ECC71', secondary: '#0B0D12' },
    signatureMeal: 'wildcard-wings', signatureDrink: 'pulse-shake', art: '/images/characters/wildcard.svg'
  },
  {
    id: 'architect', index: '06', name: 'THE ARCHITECT',
    role: { ar: 'الذكاء والاستراتيجية', en: 'Intelligence & Strategy' },
    tagline: { ar: 'بترسم المدينة قبل ما تتبني', en: 'Draws the city before it exists' },
    story: {
      ar: 'بتشوف المدينة قبل ما تتبني. بتخطط المنيو الموسمي، وبتشرب قهوتها على مهل.',
      en: 'She sees the city before it exists. Plans the seasonal menu, and drinks her coffee slowly.'
    },
    traits: [{ ar: 'تخطيط', en: 'Plan' }, { ar: 'هندسة', en: 'Build' }, { ar: 'هدوء', en: 'Calm' }],
    colors: { accent: '#6B7686', secondary: '#2ECC71' },
    signatureMeal: 'architect-risotto', signatureDrink: 'double-espresso', art: '/images/characters/architect.svg'
  }
];

export const heroById = (id?: string) => heroes.find(h => h.id === id);
