import type { EventItem } from '@/types';

export const events: EventItem[] = [
  {
    id: 'comic-nights', art: '/images/characters/wildcard.svg',
    title: { ar: 'ليالي الكوميك', en: 'Comic Nights' },
    when: { ar: 'كل خميس · ٩ م', en: 'Every Thursday · 9 PM' },
    desc: { ar: 'ستاند أب وأوبن مايك على السطوح. الميكروفون مفتوح لأي حد عنده حكاية.', en: 'Stand-up and open mic on the roof. The mic is open to anyone with a story.' },
    detail: { ar: 'بنجهز السطوح بترابيزات صغيرة وإضاءة حمرة، وبنبدأ ٩ بالظبط. العرض ساعة ونص، وبعده أوبن مايك نص ساعة. المكان محدود بـ٤٠ كرسي.', en: 'The roof gets small tables and red light. We start at nine sharp, an hour and a half of sets, then thirty minutes of open mic. Forty seats only.' },
    entry: { ar: 'الدخول ٥٠ ج.م وتتخصم من الطلب', en: 'EGP 50 entry, deducted from your order' }
  },
  {
    id: 'movie-nights', art: '/images/city/hq.svg',
    title: { ar: 'ليالي السينما', en: 'Movie Nights' },
    when: { ar: 'كل أحد · ٨ م', en: 'Every Sunday · 8 PM' },
    desc: { ar: 'فيلم على السطوح، فشار، ومشروب مع التذكرة.', en: 'A film on the roof, popcorn, and a drink with the ticket.' },
    detail: { ar: 'بنختار فيلم كل أسبوع بتصويت على إنستجرام. العرض بيبدأ ٨، والترابيزات بتتحجز قبلها. سماعات لاسلكية لكل طاولة عشان الصوت.', en: 'The film is picked by an Instagram vote each week. Screening starts at eight, tables are reserved ahead. Wireless headphones for every table.' },
    entry: { ar: '١٥٠ ج.م للفرد (فيلم + فشار + مشروب)', en: 'EGP 150 per person (film, popcorn, drink)' }
  },
  {
    id: 'gaming-nights', art: '/images/characters/architect.svg',
    title: { ar: 'ليالي الجيمنج', en: 'Gaming Nights' },
    when: { ar: 'كل تلات · ٧ م', en: 'Every Tuesday · 7 PM' },
    desc: { ar: 'تورنمنت فيفا على شاشتين، والكأس مشروب مجاني.', en: 'A FIFA tournament on two screens. The cup gets a free drink.' },
    detail: { ar: '١٦ لاعب، خروج المغلوب، ماتشات ٦ دقايق. التسجيل في المكان قبل ٧. الفايز بياخد كوبون ٥٠٠ ج.م وكرسي في الشهر كله.', en: 'Sixteen players, single elimination, six-minute matches. Sign up on the night before seven. The winner takes a EGP 500 voucher and a seat for the rest of the month.' },
    entry: { ar: 'الدخول مجاني مع أي طلب', en: 'Free entry with any order' }
  },
  {
    id: 'character-days', art: '/images/characters/sentinel.svg',
    title: { ar: 'أيام الشخصيات', en: 'Character Days' },
    when: { ar: 'أول جمعة من كل شهر', en: 'First Friday of every month' },
    desc: { ar: 'بطل واحد بياخد المنيو لليوم كله، مع طبق محدود مخصوص ليه.', en: 'One hero takes over the menu for a day, with a limited dish made only for them.' },
    detail: { ar: 'اليوم كله بلون البطل. الطبق المحدود بيتعمل ٦٠ طبق بس، وبيتقدم مع كارت الشخصية. أول ٢٠ واحد بياخدوا البوستر.', en: 'The room runs in that hero\'s colour. The limited dish is sixty plates only and comes with a character card. The first twenty guests get the poster.' },
    entry: { ar: 'بدون حجز إضافي', en: 'No extra booking needed' }
  },
  {
    id: 'seasonal', art: '/images/food/d-molten-core.svg',
    title: { ar: 'مهام الموسم', en: 'Seasonal Missions' },
    when: { ar: 'كل ٣ شهور', en: 'Every three months' },
    desc: { ar: 'منيو جديد بالكامل، أطباق بتظهر وتختفي مع الموسم.', en: 'A new menu where dishes appear and disappear with the season.' },
    detail: { ar: 'بنجرب ١٢ طبق جديد، بنسيب ٦ ونشيل ٦ بناءً على تقييماتكم في المطعم. المنيو الموسمي بيتباع في نفس الفترة بس.', en: 'We test twelve new dishes, keep six and cut six based on what you tell us in the room. Seasonal dishes only run for that window.' },
    entry: { ar: 'الأسعار على المنيو', en: 'Menu prices apply' }
  },
  {
    id: 'birthdays', art: '/images/food/d-pulse-shake.svg',
    title: { ar: 'مهام عيد الميلاد', en: 'Birthday Missions' },
    when: { ar: 'طول الأسبوع · بحجز مسبق', en: 'Any day · by reservation' },
    desc: { ar: 'طاولة مخصوص، تورتة، وديكور بلون بطلك المفضل.', en: 'A set table, a cake, and the room dressed in your hero\'s colour.' },
    detail: { ar: 'بنجهز الطاولة قبلها بساعة: كارت باسم صاحب العيد، ديكور بلون البطل، وتورتة من مطبخنا. الحجز بيتم قبلها ٤٨ ساعة على الأقل.', en: 'We set the table an hour before: a card for the birthday hero, decor in their colour and a cake from our kitchen. Book at least 48 hours ahead.' },
    entry: { ar: 'من ٩٠٠ ج.م لـ ٦ أفراد', en: 'From EGP 900 for six guests' }
  }
];
