# HEROES — A New Universe of Food & Experiences

موقع HEROES (كافيه ومطعم بفكرة الأبطال الخارقين) — عربي RTL افتراضي مع تبديل إنجليزي كامل.

- **الموقع الجاهز** في جذر الريبو: `index.html` و `assets/` و `images/` و `404.html`. ده اللي جيت هاب بيدوّر عليه.
- **`_source/`** كود المشروع (React + Vite + TypeScript + Tailwind) لو حد هيعدّل التصميم أو النصوص.

## إعادة البناء

```bash
cd _source
npm install
npm run build     # type-check + build + خطوة postbuild بتظبط مسارات جيت هاب
```

خطوة `postbuild` (`_source/scripts/pages-postbuild.mjs`) بتضيف بادئة `/heroes-universe` لمسارات الصور اللي بتتحمّل وقت التشغيل، وبتنسخ `index.html` إلى `404.html` علشان الروابط الداخلية تشتغل على GitHub Pages.

## ملاحظات

- الحجز والأوردر بيخلصوا في المتصفح، مفيش باك إند.
- مفيش أي عناوين أو أسماء أماكن حقيقية على الموقع: فروع باسم مدينة نوفا سيتي، والمواعيد والتليفون بس.
- صفحة المنيو: `/menu` — الحجوزات: `/reservations`.
