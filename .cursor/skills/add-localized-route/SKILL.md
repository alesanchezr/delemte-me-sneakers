---
name: add-localized-route
description: >-
  Adds or changes localized pages in the SOLE/ATLAS Next.js App Router app under
  app/[locale], wires next-intl copy in messages/en.json and messages/es.json,
  and updates SiteHeader/SiteFooter navigation when needed. Use this skill
  whenever the user asks for a new page or route (FAQ, policy, shipping, shop
  subsection, landing subsection), footer or header links, bilingual strings,
  locale-prefixed URLs (/en/..., /es/...), adding keys for nav or meta,
  translate UI text, fix missing translations, or work in src/i18n,
  middleware-related routing, or app/[locale] layouts—even if they do not say
  "localized route" or "next-intl." Also use when duplicating an existing page
  pattern or splitting content into a new segment.
---

# Add a localized route

SOLE/ATLAS keeps every user-facing URL under `app/[locale]/` so Spanish and English stay aligned; skipping that breaks bookmarks and SEO-style alternates.

## Workflow

1. Skim route and data boundaries in `memory-bank/docs/ARCHITECTURE.md`, then URL and message rules in `memory-bank/docs/I18N.md` (see [project docs index](../references/project-docs.md) if you need the map).
2. Create `app/[locale]/<segment>/page.tsx` (or nested segments). Mirror sibling pages: async server components, `getTranslations` / namespaces, and `generateMetadata` when the route needs its own title or description.
3. Add every new UI string to **both** `messages/en.json` and `messages/es.json`. Reuse namespace patterns from nearby routes so translators and future keys stay predictable.
4. Route internal links through `Link` from `@/src/i18n/navigation` so the active locale stays on the path—plain `next/link` paths drop that guarantee.
5. When the page should appear in global chrome, extend [components/layout/SiteHeader.tsx](../../../components/layout/SiteHeader.tsx) and/or [components/layout/SiteFooter.tsx](../../../components/layout/SiteFooter.tsx) using `getTranslations`; avoid new hardcoded visible copy in those files.
6. Confirm behavior matches `src/i18n/routing.ts` (no parallel routes outside `[locale]` for user-facing content).
7. Run `npm run build` and resolve TypeScript or missing-message errors before handing off.

## Quick links

- [AGENTS.md](../../../AGENTS.md)
- [memory-bank/docs/I18N.md](../../../memory-bank/docs/I18N.md)
