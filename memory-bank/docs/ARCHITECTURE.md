# Architecture

SOLE/ATLAS is a **static** sneaker storefront UI: catalog and copy ship with the app; there is **no database, CMS, or API layer** for shop data. Cart and checkout screens are **mock flows** (links and layout only).

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** — utilities mapped from tokens in `app/globals.css` (see [THEME.md](./THEME.md))
- **next-intl** — locales `en` (default) and `es`, configured in `src/i18n/routing.ts`

## High-level layout

| Layer | Responsibility |
|-------|----------------|
| `middleware.ts` | next-intl middleware; matcher skips `api`, `_next`, `_vercel`, static assets |
| `app/[locale]/layout.tsx` | Per-locale shell: fonts, `NextIntlClientProvider`, `SiteHeader`, `SiteFooter` |
| `app/[locale]/*/page.tsx` | Route segments: landing, shop, product `[slug]`, cart, checkout, policies, FAQ, etc. |
| `lib/data/products.ts` | Static catalog; localized product fields (`name`, `description`, …) per locale |
| `messages/<locale>.json` | UI strings (nav, sections, meta, policies text keys) |
| `components/` | Shared UI: layout chrome, `ProductCard`, policy wrapper |

## Locale and routing

- Routing is defined with `localePrefix: "always"` — URLs always include the locale segment (e.g. `/en/shop`, `/es/shop`).
- **`src/i18n/routing.ts`** is the single source for `locales` and `defaultLocale`.
- **`middleware.ts`** delegates to `createMiddleware(routing)` so unknown paths and locale handling stay consistent with next-intl.

## Request flow (simplified)

```mermaid
flowchart LR
  req[IncomingRequest]
  mw[middleware.ts]
  layout["app/[locale]/layout.tsx"]
  page["app/[locale]/.../page.tsx"]
  req --> mw
  mw --> layout
  layout --> page
```

## Data boundaries

- **Catalog:** `lib/data/products.ts` + `lib/data/types.ts`. Slugs are stable across locales; product copy uses localized field objects where required.
- **UI copy:** `messages/en.json` and `messages/es.json` only — do not hardcode user-facing strings in components for content that should translate.
- **Formatting:** `lib/format.ts` for price display conventions.

## Related

- [I18N.md](./I18N.md) — how to add locales, where messages live, URL shape
- [THEME.md](./THEME.md) — tokens, dark-first UI, Tailwind usage
