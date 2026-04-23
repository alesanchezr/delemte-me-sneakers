# Agent index — SOLE/ATLAS

Use this file as the fast entry point for how the repo is organized and where canonical docs live.

## Stack

- Next.js 15 (App Router), TypeScript, Tailwind CSS, next-intl (`en`, `es`)
- Static UI handoff: no cart/checkout persistence, no API routes — navigation and mocks only

## Commands

- `npm install` — dependencies
- `npm run dev` — development server (you can run locally; do not assume it is running)
- `npm run build` — production build (run after substantive code changes)
- `npm run lint` — `next lint`

## Repository map

| Area | Purpose |
|------|---------|
| `app/[locale]/` | All localized routes; root `/` redirects to default locale via `middleware.ts` |
| `app/globals.css` | CSS variables (design tokens) and global utilities |
| `components/` | `layout/` (header, footer, policies), `product/` (cards) |
| `lib/data/` | Static catalog (`products.ts`, `types.ts`), `format.ts` for prices |
| `messages/` | UI copy per locale (`en.json`, `es.json`) |
| `src/i18n/` | `routing.ts`, `navigation.ts`, `request.ts` for next-intl |
| `middleware.ts` | next-intl middleware + matcher |
| `memory-bank/docs/` | Canonical documentation (theme, i18n, architecture, landing) |

## Read first (canonical docs)

- [memory-bank/docs/ARCHITECTURE.md](memory-bank/docs/ARCHITECTURE.md) — layout, data flow, locale routing
- [memory-bank/docs/I18N.md](memory-bank/docs/I18N.md) — locales, URLs, messages vs product fields
- [memory-bank/docs/THEME.md](memory-bank/docs/THEME.md) — dark-first tokens, typography, no hardcoded hex
- [memory-bank/docs/LANDING.md](memory-bank/docs/LANDING.md) — landing page conversion checklist

Full doc index: [memory-bank/README.md](memory-bank/README.md).

## Cursor artifacts

- Project rules: `.cursor/rules/*.mdc`
- Project skills: `.cursor/skills/*/SKILL.md`
- Shared doc index for skills: `.cursor/skills/references/project-docs.md`

## See also

- [README.md](README.md) — human-facing intro and project tree
- [memory-bank/README.md](memory-bank/README.md) — documentation graph index
