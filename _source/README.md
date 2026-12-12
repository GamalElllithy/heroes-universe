# HEROES — A New Universe of Food & Experiences

Premium superhero-inspired café & restaurant front end. Arabic (RTL) by default, full English toggle.
Static only: no backend, no database, no admin. Cart, checkout and reservations complete in the browser.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

Deploy `dist/` to Vercel, Netlify or GitHub Pages. The app uses client-side routing, so a static host
needs a single-page rewrite (`/* -> /index.html`). On GitHub Pages, copy `dist/index.html` to `dist/404.html`.

## What is in the build

| Route | Contents |
| --- | --- |
| `/` | Cinematic opening, hero, the six-hero Universe, signature menu, featured dish, origin story, gallery, events, locations |
| `/menu` | Full menu with search, seven divisions, secret menu, featured dish |
| `/reservations` | Branch → day → time → guests → details → confirmation |

Working functionality: cart drawer with quantities and extras, checkout (delivery/pickup) with validation and an
order number, three-step reservation with a booking code, hero selector (recolours the site and re-ranks the menu),
secret menu unlocked with the code `NOVA`, events with detail modals, newsletter form.

## Where things live

```
public/images/          generated SVG art (city layers, six heroes, food, brand)
src/data/menu.ts        every dish and price — edit a number, it changes everywhere
src/data/characters.ts  the six heroes: colour, story, signature meal and drink
src/data/events.ts      events, locations.ts branches, story.ts chapters + gallery
src/i18n/dict.ts        every interface string, Arabic and English side by side
src/features/*          one folder per experience
src/styles/index.css    design tokens, typography, brand utilities
```

## Photography: the one thing that is not real yet

There is no photography in this build. Every food tile and every city layer is generated SVG art, and each menu
item carries a `photo: null` field in `src/data/menu.ts`. To drop real shots in:

1. Put the files in `public/images/food/` (WebP or AVIF, 1200×900 for cards, 1600×1200 for the featured dish).
2. Set `photo: '/images/food/your-file.webp'` on the item.
3. In `src/features/menu/MenuItemCard.tsx`, `ProductModal.tsx` and `FeaturedDish.tsx`, swap `src={item.art}` for
   `src={item.photo ?? item.art}`.

City layers (`public/images/city/`) are separate transparent SVGs so the hero parallax keeps working when you
replace them with photographic layers — keep the same file names and dimensions (1600×900) and nothing else changes.

Character artwork is a sigil system (hexagon, symbol, accent colour) rather than illustrated portraits. It is
original and consistent; a later pass can swap each `art` path for illustrated portraits without touching layout.

## Notes for the next pass

- Three.js / R3F was deliberately left out. The city is layered SVG depth + GSAP parallax, which is the fallback
  that was agreed for this pass. A real 3D hero would replace the `src/features/hero/Hero.tsx` layer stack.
- Reduced motion is respected everywhere (`prefers-reduced-motion`), and the intro can be skipped with `?skipintro=1`.
- Orders and bookings are stored in the browser (zustand + localStorage). Wire `checkout.place` and the reservation
  confirm step to a backend when phase 3 starts.
