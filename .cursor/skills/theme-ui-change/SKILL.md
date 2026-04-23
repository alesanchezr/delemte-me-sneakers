---
name: theme-ui-change
description: >-
  Applies SOLE/ATLAS visual and styling changes using the dark-first token
  system (CSS variables in app/globals.css and Tailwind mappings). Use whenever
  the user touches appearance: globals.css, tailwind.config.ts, redesign,
  spacing, typography, hero or section layout, ProductCard or grid visuals,
  header/footer chrome, buttons, borders, motion, responsive tweaks, fixing
  hardcoded colors, or asks to match THEME/Tailwind tokens—even if they only say
  "make it look better" or "consistent with the site." Also use when auditing
  hex literals in TSX/CSS or extending the design system with new semantic
  colors or radii.
---

# Theme and UI change

Arbitrary hex and one-off classes drift from the mock handoff spec; extending tokens keeps dark-first contrast and future light-mode hooks consistent.

## Workflow

1. Read `memory-bank/docs/THEME.md` for token names, type roles, and when to add vs reuse utilities ([project docs index](../references/project-docs.md)).
2. Prefer existing `:root` variables and Tailwind utilities wired in [tailwind.config.ts](../../../tailwind.config.ts).
3. When you need a color, radius, or shadow the scale does not cover, add a variable in [app/globals.css](../../../app/globals.css), map it in Tailwind, then consume the semantic class in components—avoid embedding literals in JSX.
4. Keep `globals.css` and `tailwind.config.ts` in sync when introducing new semantics so utilities stay discoverable.
5. Align typography and spacing with roles from THEME (display vs body vs UI) by copying patterns from existing pages rather than inventing new scales.
6. Run `npm run build` after substantive styling edits to catch import or type issues.

## Quick links

- [memory-bank/docs/THEME.md](../../../memory-bank/docs/THEME.md)
- [memory-bank/docs/ARCHITECTURE.md](../../../memory-bank/docs/ARCHITECTURE.md)
