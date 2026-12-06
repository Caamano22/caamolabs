# Caamo Labs — caamolabs.com

The one-page home of Caamo Labs, a one-person web studio in Vancouver, BC.
It links out to the studio's projects: [Geddit](https://geddit.ca),
[AskEmAll](https://askemall.com), [RentalRights](https://rentalrights.ca)
and [StrataRights](https://stratarights.ca).

**Stack:** Next.js 16 (App Router), TypeScript, Tailwind v4, Vercel Analytics.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

Copy `.env.example` to `.env.local` if you need to override
`NEXT_PUBLIC_SITE_URL` (defaults to https://caamolabs.com).

## Routes

| Route | What it does |
| --- | --- |
| `/` | The whole site — hero, four project cards, about strip, footer |

## Brand

- Colours: warm cream `#FAF3E7` / `#F5E6D3`, terracotta `#B8634F`,
  dark terra `#A05238`, warm ink text.
- Type: Fraunces (display) + DM Sans (body), via `next/font/google`.
- Logo: the Bubble Flask mark (speech bubble with a lab flask inside).
  Assets in `public/`: `logo-icon.webp` (mark, also the favicon),
  `logo-light.webp` (terracotta on cream — header),
  `logo-dark.webp` (cream on terracotta — footer band).

## SEO

- `app/sitemap.ts` — the single route at https://caamolabs.com, with a
  **fixed** `lastModified` date. Do NOT use `new Date()` — the site has
  Cache Components enabled, which would make the sitemap dynamic instead
  of prerendered static.
- `app/robots.ts` — allow all, points to the sitemap.
- Vercel Analytics — `<Analytics />` in `app/layout.tsx`.

## Deploy

Vercel project under team Askemall, with
`NEXT_PUBLIC_SITE_URL=https://caamolabs.com`. Pushes to `main` on GitHub
(Caamano22/caamolabs) auto-deploy. DNS (GoDaddy): A @ → Vercel IP,
CNAME www → Vercel; caamolabs.ca redirects to caamolabs.com.
