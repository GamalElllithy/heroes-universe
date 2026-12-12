import type { GalleryShot, StoryChapter } from '@/types';

export const story: StoryChapter[] = [
  {
    n: '01',
    title: { ar: 'البداية', en: 'The origin' },
    body: { ar: 'سنة ٢٠١٩، بمكينة قهوة واحدة وست كراسي في شارع جانبي. كنا بنعمل ٣٠ فنجان في اليوم، وبنكتب اسم كل واحد بيجي على الحيطة.', en: 'In 2019: one espresso machine and six chairs on a side street. Thirty cups a day, and every regular\'s name written on the wall.' }
  },
  {
    n: '02',
    title: { ar: 'المدينة', en: 'The city' },
    body: { ar: 'لما فكرنا نكبر، مش فكرنا في فرع تاني. فكرنا في مدينة. نوفا سيتي اتولدت كفكرة: مكان كل واحد فيه بطل، وكل بطل ليه طعم.', en: 'When we thought about growing, we did not think about a second branch. We thought about a city. NOVA CITY was born as an idea: everyone in it is a hero, and every hero has a flavour.' }
  },
  {
    n: '03',
    title: { ar: 'المعمل', en: 'The lab' },
    body: { ar: 'كل طبق في المنيو عدّى على المعمل ١٤ مرة على الأقل. بنجرب، بنرمي، ونعيد. اللي بيوصل للطاولة بيكون اتعمل ١٤ مرة قبلها.', en: 'Every dish on this menu passed through the lab at least fourteen times. We test, we bin it, we start again. What reaches your table has been made fourteen times before.' }
  },
  {
    n: '04',
    title: { ar: 'الطاولة', en: 'The table' },
    body: { ar: 'الأكل نص الحكاية. النص التاني إضاءة، وموسيقى، وناس بتفتكر اسمك. بنصمم الغرفة عشان تقعد أطول من ما انت ناوي.', en: 'Food is half of it. The other half is light, music and people who remember your name. The room is designed to keep you longer than you planned.' }
  },
  {
    n: '05',
    title: { ar: 'الطاقم', en: 'The crew' },
    body: { ar: '٣٤ واحد بيشتغلوا هنا. أغلبهم بدأوا في الصالة وبقوا في المطبخ أو البار. بنكبر من جوه، وده اللي بيخلي المكان حاجة واحدة.', en: 'Thirty-four people work here. Most started on the floor and ended up in the kitchen or on the bar. We grow from inside, and that is why the place feels like one thing.' }
  }
];

export const gallery: GalleryShot[] = [
  { src: '/images/space/g-interior.webp', caption: { ar: 'الصالة بعد المغرب', en: 'The room after dark' }, tall: true },
  { src: '/images/space/g-barista.webp', caption: { ar: 'محطة القهوة', en: 'The coffee station' } },
  { src: '/images/space/g-kitchen.webp', caption: { ar: 'في المطبخ', en: 'In the kitchen' } },
  { src: '/images/space/g-table.webp', caption: { ar: 'طاولة جاهزة', en: 'A table, set' }, tall: true },
  { src: '/images/space/g-coffee.webp', caption: { ar: 'كوباية الصبح', en: 'The morning cup' } },
  { src: '/images/space/g-room.webp', caption: { ar: 'الضوء الهادي', en: 'Low light' } }
];
