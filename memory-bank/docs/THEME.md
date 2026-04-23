# Theme

The theme is **dark-first**. Every component reads colors from CSS variables in `app/globals.css`, mapped to Tailwind utilities in `tailwind.config.ts`. Components should never hardcode hex values. If you need a value the token system does not provide, add a token first.

## Color space

- Tokens are **HSL triplets** (e.g. `220 14% 7%`), consumed via `hsl(var(--background))` in Tailwind.
- Alpha modifiers use Tailwind's `/` syntax against the token (e.g. `bg-primary/15`).

## Token names

Define canonical names on `:root` (dark default). A second set is reserved for a future `[data-theme="light"]` (already included as a starting point but not exposed via UI).

| Token                        | Purpose                                          |
| ---------------------------- | ------------------------------------------------ |
| `--background`               | App canvas                                       |
| `--foreground`               | Primary text on canvas                           |
| `--card`, `--card-foreground`| Surfaces (cards, nav bars, footer)               |
| `--popover`                  | Tooltips, dropdowns (reserved)                   |
| `--muted`, `--muted-foreground` | Secondary surface / secondary text            |
| `--border`                   | Hairlines, dividers, card outlines               |
| `--input`                    | Input surfaces                                   |
| `--ring`                     | Focus rings                                      |
| `--primary`, `--primary-foreground` | Brand accent / CTAs                        |
| `--accent`, `--accent-foreground`   | Secondary accent (currently white on black) |
| `--destructive`              | Errors (reserved for future)                     |
| `--radius`                   | Base corner radius                               |
| `--header-height`            | Sticky header measurement                        |
| `--container-max`            | Max content width                                |

## Typography

- Font stack: `Inter` via `next/font/google`, mapped to `--font-sans` and `font-sans` in Tailwind.
- Scale: Tailwind's defaults (`text-xs` … `text-6xl`). Roles:
  - **Display:** `text-5xl`/`text-6xl`, `font-bold`, `tracking-tight` — hero titles.
  - **Title:** `text-3xl`/`text-4xl`, `font-bold`, `tracking-tight` — section H2.
  - **Lead:** `text-lg`, `text-muted-foreground` — paragraph under a title.
  - **Body:** `text-sm`/`text-base` default line-height.
  - **Label / eyebrow:** `text-xs`/`text-[11px]`, `uppercase`, `tracking-[0.18em]` — section eyebrows.

Use the `.eyebrow` utility class (`@layer components`) for the eyebrow label so the style stays consistent.

## Spacing and layout

- Container: `.container-content` (`max-width: var(--container-max)`, responsive side padding) — use on every top-level page/section wrapper.
- Section rhythm: `.section` = `py-16 sm:py-20 lg:py-24`.
- Product grid: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4` with `gap-5`.
- Card aspect ratio: `aspect-[4/5]` for product images.

## Components (recipes)

- **Primary CTA:** `.btn-primary` — filled `bg-primary`, `text-primary-foreground`, medium radius, hover reduces opacity.
- **Secondary CTA:** `.btn-secondary` — bordered, transparent, hover fills with `bg-muted`.
- **Ghost link / nav:** `.btn-ghost` — minimal padding, hover fills with `bg-muted`.
- **Disabled / fake control:** `.btn-disabled` — reduced opacity, `cursor-not-allowed`, no focus ring that implies activation.
- **Eyebrow:** `.eyebrow` — small, uppercase, widely-tracked label in `text-primary`.
- **Muted link:** `.link-muted` — secondary footer/list links.

## Motion

- Global: `transition-colors` on interactive elements only.
- Cards: subtle `scale-[1.03]` on hover via `group-hover` with `duration-500`.
- No autoplay video, parallax, or entrance animations in this phase.

## Accessibility

- Every real link and button gets a visible focus ring using `--ring` (declared in `globals.css` base layer).
- Fake controls (`.btn-disabled`, PDP size cells) render with `aria-disabled` and without focusable interaction.
- Size row uses `<ul>` with non-focusable `<span>` cells to avoid implying interactivity.
- Target contrast: meet **WCAG AA** for body text on `--background` and `--card`.

## Extending the theme

Add tokens in `globals.css` and surface them through `tailwind.config.ts` `theme.extend.colors`. Document the rationale here (a single line is enough) whenever brand color changes. Avoid adding a one-off hex value inside a component — open an issue or add a token.

## File ownership

- Token edits: **only** in `app/globals.css` and `tailwind.config.ts`.
- New UI must use tokens. Deviations need a line in this doc (e.g. "Checkout mock uses a wider container because …").
