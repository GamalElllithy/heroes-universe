import type { MenuItem, MenuOption } from '@/types';

/** Extras you can add to any item that allows them. */
export const options: MenuOption[] = [
  { id: 'cheese', label: { ar: 'شيدر إضافي', en: 'Extra cheddar' }, price: 25 },
  { id: 'patty', label: { ar: 'قرص لحمة إضافي', en: 'Extra patty' }, price: 60 },
  { id: 'jalapeno', label: { ar: 'جالابينو', en: 'Jalapeño' }, price: 15 },
  { id: 'sauce', label: { ar: 'صوص إضافي', en: 'Extra sauce' }, price: 10 },
  { id: 'shot', label: { ar: 'شوت إسبريسو', en: 'Espresso shot' }, price: 15 },
  { id: 'oat', label: { ar: 'لبن شوفان', en: 'Oat milk' }, price: 15 },
  { id: 'cream', label: { ar: 'كريمة مخفوقة', en: 'Whipped cream' }, price: 15 }
];

/* Every dish has its own generated panel: /public/images/food/d-<id>.svg
   Replace with photography via the `photo` field on each item. */

type Raw = Omit<MenuItem, 'art'>;

/** Prices are EGP. Edit a number here and it changes everywhere on the site. */
const raw: Raw[] = [
  // ---------------------------------------------------------------- BURGERS
  {
    id: 'pulse-smash', category: 'burgers', price: 215, hero: 'pulse',
    name: { ar: 'بلس سماش', en: 'THE PULSE SMASH' },
    desc: { ar: 'دبل سماش بيف، شيدر سايح، بصل مخلل، وصوص الطاقة الحار.', en: 'Double smashed beef, molten cheddar, pickled onion and our hot energy sauce.' },
    ingredients: { ar: '١٨٠ جم بيف، شيدر، بصل مخلل، خس، صوص الطاقة، عيش بريوش.', en: '180g beef, cheddar, pickled onion, lettuce, energy sauce, brioche bun.' },
    tags: ['signature', 'spicy'], options: ['cheese', 'patty', 'jalapeno'], photo: null
  },
  {
    id: 'forge-double', category: 'burgers', price: 245, hero: 'forge',
    name: { ar: 'فورج دبل', en: 'THE FORGE DOUBLE' },
    desc: { ar: 'بيف مدخّن، جودة مدخنة، بصل كراميل، وصوص الفورج.', en: 'Smoked beef, smoked gouda, caramelised onion and forge sauce.' },
    ingredients: { ar: '٢٠٠ جم بيف مدخّن، جودة، بصل كراميل، خس، صوص الفورج.', en: '200g smoked beef, gouda, caramelised onion, lettuce, forge sauce.' },
    tags: ['signature'], options: ['cheese', 'patty'], photo: null
  },
  {
    id: 'sentinel-classic', category: 'burgers', price: 175, hero: 'sentinel',
    name: { ar: 'سينتينل كلاسيك', en: 'SENTINEL CLASSIC' },
    desc: { ar: 'البرجر الكلاسيك اللي كل حاجة بتبدأ منه.', en: 'The classic everything else is measured against.' },
    ingredients: { ar: '١٦٠ جم بيف، شيدر، طماطم، خس، مخلل، صوص البيت.', en: '160g beef, cheddar, tomato, lettuce, pickles, house sauce.' },
    tags: [], options: ['cheese', 'patty'], photo: null
  },
  {
    id: 'wildcard-crunch', category: 'burgers', price: 195, hero: 'wildcard',
    name: { ar: 'وايلدكارد كرانش', en: 'WILDCARD CRUNCH' },
    desc: { ar: 'فراخ مقرمشة، جالابينو، وهوني ماسترد. الطلب اللي مش متوقع.', en: 'Crispy chicken, jalapeño and honey mustard. The order you did not see coming.' },
    ingredients: { ar: 'صدر فراخ مقرمش، جالابينو، كرنب، هوني ماسترد.', en: 'Crispy chicken breast, jalapeño, slaw, honey mustard.' },
    tags: ['spicy'], options: ['cheese', 'jalapeno'], photo: null
  },
  {
    id: 'night-shift', category: 'burgers', price: 230,
    name: { ar: 'نايت شيفت', en: 'NIGHT SHIFT' },
    desc: { ar: 'مشروم مقلي، جودة سويسري، وترافل مايونيز.', en: 'Sautéed mushrooms, swiss and truffle mayo.' },
    ingredients: { ar: '١٨٠ جم بيف، مشروم، جودة سويسري، ترافل مايونيز.', en: '180g beef, mushrooms, swiss cheese, truffle mayo.' },
    tags: [], options: ['cheese', 'patty'], photo: null
  },
  // ------------------------------------------------------------------ PIZZA
  {
    id: 'nova-pepperoni', category: 'pizza', price: 235,
    name: { ar: 'نوفا بيبروني', en: 'NOVA PEPPERONI' },
    desc: { ar: 'بيبروني بيف، موتزاريلا، وصلصة مطبوخة ببطء.', en: 'Beef pepperoni, mozzarella and slow-cooked tomato.' },
    ingredients: { ar: 'عجينة ٤٨ ساعة، صلصة طماطم، موتزاريلا، بيبروني بيف.', en: '48-hour dough, tomato sauce, mozzarella, beef pepperoni.' },
    tags: ['bestseller'], options: ['cheese', 'jalapeno'], photo: null
  },
  {
    id: 'forge-fire', category: 'pizza', price: 255, hero: 'forge',
    name: { ar: 'فورج فاير', en: 'FORGE FIRE' },
    desc: { ar: 'بيف حار، فلفل مشوي، جودة مدخنة، وعسل حار على الوش.', en: 'Spicy beef, roasted peppers, smoked cheese and hot honey on top.' },
    ingredients: { ar: 'بيف حار، فلفل ألوان، جودة مدخنة، عسل حار.', en: 'Spicy beef, sweet peppers, smoked cheese, hot honey.' },
    tags: ['spicy'], options: ['cheese', 'jalapeno'], photo: null
  },
  {
    id: 'orbit-white', category: 'pizza', price: 245, hero: 'orbit',
    name: { ar: 'أوربت وايت', en: 'ORBIT WHITE' },
    desc: { ar: 'أربع أجبان، عسل، وجوز محمّص. من غير طماطم خالص.', en: 'Four cheeses, honey and toasted walnut. No tomato at all.' },
    ingredients: { ar: 'موتزاريلا، جودة، بارميزان، ريكوتا، عسل، جوز.', en: 'Mozzarella, gouda, parmesan, ricotta, honey, walnut.' },
    tags: ['veg'], options: ['cheese'], photo: null
  },
  {
    id: 'garden-protocol', category: 'pizza', price: 205,
    name: { ar: 'جاردن بروتوكول', en: 'GARDEN PROTOCOL' },
    desc: { ar: 'خضار مشوية، بيستو ريحان، وطماطم شيري.', en: 'Roasted vegetables, basil pesto and cherry tomato.' },
    ingredients: { ar: 'كوسة، باذنجان، فلفل، بيستو، طماطم شيري.', en: 'Courgette, aubergine, peppers, pesto, cherry tomato.' },
    tags: ['veg'], options: ['cheese'], photo: null
  },
  // ------------------------------------------------------------------ MAINS
  {
    id: 'sentinel-platter', category: 'mains', price: 520, hero: 'sentinel',
    name: { ar: 'سينتينل بلاتر', en: 'THE SENTINEL PLATTER' },
    desc: { ar: 'مشوي مشكل لشخصين على الفحم، مع أرز وسلطات.', en: 'Mixed grill for two over charcoal, with rice and salads.' },
    ingredients: { ar: 'كفتة، شيش طاووق، ريش، أرز بالشعرية، سلطة بلدي، طحينة.', en: 'Kofta, shish tawook, lamb ribs, rice, baladi salad, tahina.' },
    tags: ['sharing', 'signature'], options: ['sauce'], photo: null
  },
  {
    id: 'orbit-ribs', category: 'mains', price: 390, hero: 'orbit',
    name: { ar: 'أوربت ريبس', en: 'ORBIT RIBS' },
    desc: { ar: 'ريبس بقري مطبوخ ٦ ساعات، صوص باربكيو، وكول سلو.', en: 'Beef ribs cooked six hours, BBQ glaze and slaw.' },
    ingredients: { ar: 'ريبس بقري، صوص باربكيو، كول سلو، مخلل.', en: 'Beef ribs, BBQ sauce, coleslaw, pickles.' },
    tags: [], options: ['sauce'], photo: null
  },
  {
    id: 'architect-risotto', category: 'mains', price: 265, hero: 'architect',
    name: { ar: 'ريزوتو المهندس', en: "ARCHITECT'S RISOTTO" },
    desc: { ar: 'ريزوتو مشروم بالبارميزان، زعتر وليمون.', en: 'Mushroom risotto with parmesan, thyme and lemon.' },
    ingredients: { ar: 'أرز أربوريو، مشروم، بارميزان، زبدة، زعتر، ليمون.', en: 'Arborio rice, mushrooms, parmesan, butter, thyme, lemon.' },
    tags: ['veg'], options: ['cheese'], photo: null
  },
  {
    id: 'wildcard-wings', category: 'mains', price: 240, hero: 'wildcard',
    name: { ar: 'وايلدكارد وينجز', en: 'WILDCARD WINGS' },
    desc: { ar: '١٢ جناح بثلاث صوصات: باربكيو، بافلو، وعسل حار.', en: 'Twelve wings, three sauces: BBQ, buffalo and hot honey.' },
    ingredients: { ar: '١٢ جناح فراخ، صوص باربكيو، بافلو، عسل حار.', en: 'Twelve chicken wings, BBQ, buffalo, hot honey.' },
    tags: ['spicy', 'sharing'], options: ['sauce'], photo: null
  },
  // ------------------------------------------------------------------ SIDES
  {
    id: 'pulse-fries', category: 'sides', price: 120,
    name: { ar: 'بلس فرايز', en: 'PULSE FRIES' },
    desc: { ar: 'فرايز مقلية مرتين، صوص شيدر، وجالابينو.', en: 'Double-fried fries, cheddar sauce and jalapeño.' },
    ingredients: { ar: 'بطاطس، صوص شيدر، جالابينو، بصل أخضر.', en: 'Potatoes, cheddar sauce, jalapeño, spring onion.' },
    tags: ['sharing'], options: ['cheese', 'jalapeno'], photo: null
  },
  {
    id: 'onion-rings', category: 'sides', price: 95,
    name: { ar: 'حلقات بصل', en: 'ONION RINGS' },
    desc: { ar: 'بصل مقرمش مع صوص باربكيو.', en: 'Crisp onion rings with BBQ dip.' },
    ingredients: { ar: 'بصل، بقسماط، صوص باربكيو.', en: 'Onion, breadcrumbs, BBQ sauce.' },
    tags: ['veg'], options: ['sauce'], photo: null
  },
  {
    id: 'coleslaw-cup', category: 'sides', price: 65,
    name: { ar: 'كول سلو', en: 'COLESLAW CUP' },
    desc: { ar: 'كرنب وجزر بصوص كريمي بارد.', en: 'Cabbage and carrot in a cold creamy dressing.' },
    ingredients: { ar: 'كرنب، جزر، مايونيز، خل، سكر.', en: 'Cabbage, carrot, mayo, vinegar, sugar.' },
    tags: ['veg'], options: [], photo: null
  },
  {
    id: 'garlic-bread', category: 'sides', price: 75,
    name: { ar: 'عيش بالثوم', en: 'GARLIC BREAD' },
    desc: { ar: 'عيش ساوردو بالثوم والزبدة والبارميزان.', en: 'Sourdough with garlic butter and parmesan.' },
    ingredients: { ar: 'ساوردو، زبدة، ثوم، بارميزان، بقدونس.', en: 'Sourdough, butter, garlic, parmesan, parsley.' },
    tags: ['veg'], options: ['cheese'], photo: null
  },
  // ----------------------------------------------------------------- SWEETS
  {
    id: 'molten-core', category: 'sweets', price: 130,
    name: { ar: 'مولتن كور', en: 'MOLTEN CORE' },
    desc: { ar: 'كيكة شوكولاتة سايحة من النص، وآيس كريم فانيليا.', en: 'Chocolate cake with a molten centre, vanilla ice cream.' },
    ingredients: { ar: 'شوكولاتة داكنة، زبدة، بيض، آيس كريم فانيليا.', en: 'Dark chocolate, butter, eggs, vanilla ice cream.' },
    tags: ['bestseller'], options: [], photo: null
  },
  {
    id: 'hero-cheesecake', category: 'sweets', price: 125,
    name: { ar: 'تشيز كيك البطل', en: 'HERO CHEESECAKE' },
    desc: { ar: 'تشيز كيك لوتس بارد بكراميل مملح.', en: 'Chilled lotus cheesecake with salted caramel.' },
    ingredients: { ar: 'جبنة كريمية، لوتس، كراميل مملح، بسكوت.', en: 'Cream cheese, lotus, salted caramel, biscuit base.' },
    tags: [], options: [], photo: null
  },
  {
    id: 'midnight-brownie', category: 'sweets', price: 115,
    name: { ar: 'براوني نص الليل', en: 'MIDNIGHT BROWNIE' },
    desc: { ar: 'براوني دبل شوكولاتة، صوص شوكولاتة سخن.', en: 'Double-chocolate brownie with warm chocolate sauce.' },
    ingredients: { ar: 'شوكولاتة، كاكاو، زبدة، سكر بني، جوز.', en: 'Chocolate, cocoa, butter, brown sugar, walnut.' },
    tags: [], options: [], photo: null
  },
  // ------------------------------------------------------------- ENERGY LAB
  {
    id: 'turkish-core', category: 'energy', price: 50,
    name: { ar: 'تركي كور', en: 'TURKISH CORE' },
    desc: { ar: 'قهوة تركي على الرمل، سادة أو مظبوط.', en: 'Turkish coffee on sand, plain or medium sweet.' },
    ingredients: { ar: 'بن محمّص عندنا، مطحون ناعم.', en: 'Our own roast, finely ground.' },
    tags: [], options: [], photo: null
  },
  {
    id: 'double-espresso', category: 'energy', price: 55,
    name: { ar: 'إسبريسو دوبل', en: 'DOUBLE ESPRESSO' },
    desc: { ar: 'شوتين من محمّصنا، نوتات كراميل وشوكولاتة.', en: 'Two shots of our roast. Caramel and chocolate notes.' },
    ingredients: { ar: '١٨ جم بن، استخلاص ٢٥ ثانية.', en: '18g coffee, 25-second extraction.' },
    tags: [], options: ['shot'], photo: null
  },
  {
    id: 'spanish-latte', category: 'energy', price: 95,
    name: { ar: 'سبانيش لاتيه', en: 'SPANISH LATTE' },
    desc: { ar: 'آيس لاتيه باللبن المكثف المحلى. حلو زيادة، وده المقصود.', en: 'Iced latte with sweetened condensed milk. Sweet by design.' },
    ingredients: { ar: 'إسبريسو دوبل، لبن مكثف، تلج.', en: 'Double espresso, condensed milk, ice.' },
    tags: ['bestseller'], options: ['shot', 'oat'], photo: null
  },
  {
    id: 'v60', category: 'energy', price: 85,
    name: { ar: 'V60', en: 'V60 POUR OVER' },
    desc: { ar: 'تحضير يدوي، تحميص فاتح، نوتات فاكهية.', en: 'Hand-poured, light roast, fruity notes.' },
    ingredients: { ar: '٢٢ جم بن، ٣٦٠ مل مياه، ٣ دقايق.', en: '22g coffee, 360ml water, three minutes.' },
    tags: [], options: [], photo: null
  },
  // ----------------------------------------------------------------- SHAKES
  {
    id: 'pulse-shake', category: 'shakes', price: 120, hero: 'pulse',
    name: { ar: 'شيك بلس', en: 'PULSE SHAKE' },
    desc: { ar: 'فراولة، آيس كريم فانيليا، وكريمة.', en: 'Strawberry, vanilla ice cream and cream.' },
    ingredients: { ar: 'فراولة، آيس كريم، لبن، كريمة.', en: 'Strawberry, ice cream, milk, cream.' },
    tags: [], options: ['cream'], photo: null
  },
  {
    id: 'orbit-shake', category: 'shakes', price: 125, hero: 'orbit',
    name: { ar: 'شيك أوربت', en: 'ORBIT SHAKE' },
    desc: { ar: 'بلوبيري وفانيليا بلون المدينة بالليل.', en: 'Blueberry and vanilla, the colour of the city at night.' },
    ingredients: { ar: 'بلوبيري، آيس كريم فانيليا، لبن، كريمة.', en: 'Blueberry, vanilla ice cream, milk, cream.' },
    tags: [], options: ['cream'], photo: null
  },
  {
    id: 'forge-shake', category: 'shakes', price: 130, hero: 'forge',
    name: { ar: 'شيك فورج', en: 'FORGE SHAKE' },
    desc: { ar: 'كراميل مملح، بسكوت، وكريمة مخفوقة.', en: 'Salted caramel, biscuit crumb and whipped cream.' },
    ingredients: { ar: 'كراميل مملح، بسكوت، آيس كريم، كريمة.', en: 'Salted caramel, biscuit, ice cream, cream.' },
    tags: [], options: ['cream'], photo: null
  },
  // ----------------------------------------------------------------- SECRET
  {
    id: 'secret-sauce', category: 'burgers', price: 299, secret: true,
    name: { ar: 'الصوص السري', en: 'THE SECRET SAUCE' },
    desc: { ar: 'برجر مش موجود في المنيو. الصوص بيتغير كل أسبوع.', en: 'A burger that is not on the menu. The sauce changes every week.' },
    ingredients: { ar: 'بيف مفروم، صوص سري، بصل مكرمل، جودة.', en: 'Minced beef, secret sauce, caramelised onion, gouda.' },
    tags: ['secret'], options: ['patty'], photo: null
  },
  {
    id: 'zero-hour', category: 'energy', price: 105, secret: true,
    name: { ar: 'زيرو آور', en: 'ZERO HOUR' },
    desc: { ar: 'كولد برو منقّع ١٨ ساعة، يقدم على تلج كبير.', en: 'Cold brew steeped 18 hours, poured over a single block of ice.' },
    ingredients: { ar: 'بن كولد برو، مياه، تلج.', en: 'Cold brew coffee, water, ice.' },
    tags: ['secret'], options: ['oat'], photo: null
  },
  {
    id: 'heroes-cut', category: 'mains', price: 620, secret: true,
    name: { ar: 'قطعة البطل', en: "HERO'S CUT" },
    desc: { ar: 'ريب آي ٣٠٠ جرام على الفحم، تقدم بسكينة واحدة.', en: '300g ribeye over charcoal, served with one knife.' },
    ingredients: { ar: 'ريب آي ٣٠٠ جم، ملح خشن، فلفل، زبدة عشبية.', en: '300g ribeye, coarse salt, pepper, herb butter.' },
    tags: ['secret'], options: ['sauce'], photo: null
  }
];

export const menu: MenuItem[] = raw.map(i => ({
  ...i,
  art: `/images/food/d-${i.id}.svg`,            // generated fallback if a photo is missing
  photo: `/images/food/p-${i.id}.webp`          // real photography (Pexels, see ATTRIBUTION.md)
}));
export const publicMenu = menu.filter(i => !i.secret);
export const secretMenu = menu.filter(i => i.secret);
export const menuItemById = (id: string) => menu.find(i => i.id === id);
export const optionById = (id: string) => options.find(o => o.id === id);
export const FEATURED_ID = 'pulse-smash';
