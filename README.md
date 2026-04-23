# SOLE/ATLAS — Sneaker shop (static UI/UX handoff)

A static, dark-themed Next.js (App Router) + TypeScript + Tailwind sneaker storefront designed as a UI/UX handoff mock. No cart state, no checkout, no API routes — links only.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- next-intl (i18n with `en`, `es`)

## Getting started

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` — you will be redirected to `/en`. Switch to Spanish via the `EN | ES` toggle in the header (or visit `/es`).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — start the production build locally
- `npm run lint` — lint with `next lint`

## Project structure

```
app/
  [locale]/
    layout.tsx              // root layout per locale (html, body, providers)
    page.tsx                // landing (hero, trust, featured, bestsellers, reviews, FAQ)
    shop/page.tsx           // product grid
    product/[slug]/page.tsx // product detail
    cart/page.tsx           // static cart mock
    checkout/page.tsx       // static checkout mock (no submission)
    shipping | returns | privacy | terms | faq | size-guide
  globals.css               // design tokens + utility recipes
components/
  layout/ SiteHeader, SiteFooter, LocaleSwitcher, PolicyPage
  product/ ProductCard
lib/
  data/products.ts          // static catalog with localized fields
  data/types.ts
  format.ts                 // price formatting
messages/
  en.json
  es.json
src/i18n/
  routing.ts | navigation.ts | request.ts
middleware.ts
memory-bank/docs/
  ARCHITECTURE.md | I18N.md | THEME.md | LANDING.md
```

Agent-oriented index (stack, conventions, links): see [AGENTS.md](./AGENTS.md).

## Shop “storage”

There is no database or CMS. All catalog content lives in `lib/data/products.ts`, with localized fields for `name`, `description`, `colorway`, and image `alt` text. UI strings live in `messages/<locale>.json`. Everything is compiled into the bundle at build time.

## Docs

Canonical docs live under `memory-bank/docs/`. Full index: [memory-bank/README.md](./memory-bank/README.md).

- [memory-bank/docs/I18N.md](./memory-bank/docs/I18N.md) — i18n setup, locales, URL shape, content strategy
- [memory-bank/docs/THEME.md](./memory-bank/docs/THEME.md) — design tokens and theme conventions
- [memory-bank/docs/LANDING.md](./memory-bank/docs/LANDING.md) — conversion checklist for the landing page
- [memory-bank/docs/ARCHITECTURE.md](./memory-bank/docs/ARCHITECTURE.md) — system layout and request flow
