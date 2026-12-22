# Toy Land Delhi, demo shop

Mobile-first catalogue with WhatsApp ordering. Next.js, TypeScript, Tailwind CSS, Motion and Zustand. No backend and no environment variables.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000, or the Network address on your phone
npm run lint
npm run build && npm start
```

To test on a phone, connect it to the same Wi-Fi and open the "Network" address that `npm run dev` prints. Restart the command if you change Wi-Fi. For a real demo, use the Vercel link: it is much faster than development mode.

## Before the client demo

1. Check the logo files: `public/logo.jpg` (original, round badge in the footer), `public/logo-wide.webp` (no background, header) and `public/logo-mark.png` (plane only, chat example and browser icon in `app/icon.png`).
2. After deploying, open the home, shop and a few product pages once. Photos are prepared on the first visit and load faster after that.
3. Check the WhatsApp number in `data/site.ts`. Messages go to this number for real.

## Deploy on Vercel

1. Push this folder to a new GitHub repository.
2. On vercel.com choose Add New, then Project, and import the repository.
3. Leave every setting as it is (Vercel detects Next.js) and press Deploy.
4. Open the address on your phone and send yourself a test order.

Without GitHub: run `npx vercel` in this folder, then `npx vercel --prod`.

## Edit the content

| What | Where |
| --- | --- |
| Phones, WhatsApp, Instagram, offer strip | `data/site.ts` |
| Address, hours, email, delivery and return promise, certifications, rating | `data/site.ts`. Empty fields stay hidden |
| Bestsellers, reel order, search suggestions | `data/site.ts` |
| Products and prices | `data/products.ts` |
| Toys in the hero | `components/hero.tsx` (`cast` list) |
| Category blocks | `components/category-showcase.tsx` |
| Policy pages (draft text) | `app/delivery`, `app/returns`, `app/privacy`, `app/contact` |

**Product photo:** save it as `public/products/[slug].webp` and list it in `images` on that product. A transparent background looks best, because the toy then stands on the coloured tile.

**Reel video:** save it as `public/videos/[slug].mp4` and set `video: "/videos/[slug].mp4"`.

## Going live

- Check that every photo shows the exact item the shop sells, and that the shop may sell and advertise the character toys.
- Replace every demo price, age and specification, then clear `demoNote` in `data/site.ts`.
- Remove the draft label in `components/text-page.tsx` once the client approves the policy text.
- Set `allowSearchEngines: true` in `data/site.ts`. Until then search engines are told not to list the site.

Fonts are Baloo 2 and Hind (SIL Open Font License), stored in `app/fonts` with the rupee sign added.
