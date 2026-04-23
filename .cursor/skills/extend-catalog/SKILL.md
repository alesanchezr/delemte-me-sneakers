---
name: extend-catalog
description: >-
  Adds or edits products in the static TypeScript catalog (lib/data/products.ts,
  types), keeping per-locale strings consistent and detail/shop routes working.
  Use when the user adds a sneaker, SKU, slug, price, image, colorway,
  bestseller row, grid item, product detail content, localized name or
  description, or fixes catalog types—whether they mention "catalog," "SKU,"
  or "products.ts." Also use when product cards, shop grid, or
  app/[locale]/product/[slug] break after data changes or when aligning
  format.ts usage with new price rules.
---

# Extend the product catalog

Catalog entries compile into the bundle; TypeScript enforces translated fields so English and Spanish cannot silently diverge.

## Workflow

1. Review localized-field rules and strategy in `memory-bank/docs/I18N.md` and data boundaries in `memory-bank/docs/ARCHITECTURE.md` ([project docs index](../references/project-docs.md)).
2. Adjust [lib/data/types.ts](../../../lib/data/types.ts) when the product record gains fields; keep localized strings typed with the same `LocalizedString` (or equivalent) patterns as existing entries.
3. Edit [lib/data/products.ts](../../../lib/data/products.ts): stable `slug`, shared assets and pricing where appropriate, and **every locale key filled** on each localized string column so the compiler catches gaps.
4. Confirm [app/[locale]/product/[slug]/page.tsx](../../../app/[locale]/product/[slug]/page.tsx) resolves the slug via existing helpers—follow imports and lookup patterns already in that file.
5. Re-check [components/product/ProductCard.tsx](../../../components/product/ProductCard.tsx) and [app/[locale]/shop/page.tsx](../../../app/[locale]/shop/page.tsx) for type compatibility after shape changes.
6. If pricing or formatting rules shift, review [lib/format.ts](../../../lib/format.ts).
7. Run `npm run build` and fix missing locale fields or type errors before finishing.

## Quick links

- [memory-bank/docs/I18N.md](../../../memory-bank/docs/I18N.md)
