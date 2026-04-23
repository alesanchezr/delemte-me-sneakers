# Landing page — conversion checklist

This is the reference for what goes on `/[locale]/` (the home page) and why. The goal is a UI/UX mock that looks like a real storefront and can later be A/B tested, without implementing any of the behaviors (no analytics, real payments, or dynamic inventory).

## Above the fold

- [x] **Clear value proposition** — one headline + one supporting line, both from `messages/*` (`home.hero.title`, `home.hero.subtitle`).
- [x] **Primary CTA** — high-contrast `<Link>` to `/shop` ("Shop the collection").
- [x] **Secondary CTA** — lower-priority link to `#featured` anchor on the same page.
- [x] **Hero media** — one strong product shot via `next/image` with `priority` (LCP).
- [x] **Localized alt text** — `home.hero.imageAlt` per locale.
- [x] **Top-line stats strip** — "Pairs / Brands / Returns" anchored under the CTA to reinforce the value prop (no fake numbers).

## Trust & risk reduction

- [x] **Trust strip** below hero — shipping, returns, authenticity, support (4 concise items, copy in i18n files).
- [x] **Policy routes** — static pages at `/[locale]/shipping`, `/[locale]/returns`, `/[locale]/privacy`, `/[locale]/terms`, all linked from the footer.
- [x] **Payment strip placeholder** — monochrome card-brand labels in the footer (`VISA / MC / AMEX / APPLE PAY`) — decorative only, no real gateway.

## Social proof

- [x] **Testimonials section** — 3 quote cards with five-star rows and a heading labelled "Demo testimonials / Placeholder reviews" so reviewers know the copy is not real customer data.
- [ ] **Press / brand row** — not implemented in v1; add when we have real partners (placeholders were rejected to avoid implying PR we do not have).

## Product discovery

- [x] **Featured collection** — 6 cards in a 2/3-column grid with a `View all sneakers` secondary CTA.
- [x] **Bestsellers section** — 4 cards on a tinted surface to break visual rhythm.
- [ ] **Category teasers** — deliberately omitted; filters are noted as UI preview on `/shop`.

## PDP (product detail)

- [x] **Title and price above the fold** — title, brand eyebrow, colorway, price, description.
- [x] **Shipping/returns one-liner** — `product.shippingLine` with a link to `/shipping`.
- [x] **Size row** — non-interactive cells with `aria-disabled="true"` and `cursor-not-allowed`; microcopy clarifies this is a preview.
- [x] **Related products** — 3 cards from the same category.

## FAQ & objections

- [x] **Home FAQ** — 4 items using `<details>/<summary>` for accessibility and no JS.
- [x] **Full FAQ route** — `/[locale]/faq` with shipping/returns/sizing/authenticity groups.
- [x] **Size guide** — `/[locale]/size-guide` with a US/EU/UK/CM table and fit tips.

## Technical UX

- **Mobile-first**: tap targets on CTAs are ≥40 px high via `.btn-primary` padding.
- **LCP**: hero image uses `priority`; grid images 0–3 on the shop get `priority` too.
- **CLS**: every image has a fixed aspect ratio container (`aspect-[4/5]` for products, hero container matches).
- **Fonts**: `next/font/google` `Inter` with `display: swap`.

## Accessibility

- Single `<h1>` on the landing (hero title).
- Section headings use `<h2>`, FAQ items use `<details>/<summary>`.
- Skip-to-content link in `app/[locale]/layout.tsx`.
- Focus ring visible on every real interactive element.

## Ethics

- **No fake urgency** — no countdown timers or "only 2 left" messages.
- **Testimonials labelled as demo** — the eyebrow/subtitle makes it clear they are sample copy.
- **Policy pages match what the home page claims** — free shipping over $120 and 30-day returns are consistent across `home.hero`, PDP microcopy, and `/[locale]/shipping`, `/[locale]/returns`.

## Future analytics hooks (not implemented)

- Primary CTA `Link` could gain `data-analytics="home-hero-cta"` later.
- Featured/bestseller cards could emit a `data-product-id` when clicked.
- FAQ expansions could track `details` state.

Keeping these ideas documented here — they do not need code until the shop becomes interactive.
