---
name: Sneaker shop frontend
overview: "Static UI/UX-only sneaker storefront (Next.js): conversion-oriented landing structure, i18n, dark-themed tokens per docs/THEME.md, product data in-repo, navigation only—no cart logic or interactivity."
todos:
  - id: scaffold-next
    content: Scaffold Next.js (App Router) + TS + Tailwind; configure next/image remote patterns for product image hosts
    status: completed
  - id: i18n-setup
    content: Add next-intl (or equivalent); app/[locale] segment, middleware, default locale, messages/*.json for UI strings; locale switcher using Link only; document in docs/I18N.md
    status: completed
  - id: product-data
    content: Product types + static catalog with i18n strategy (per-locale files or localized fields) + real image URLs and slugs—bundled at build time
    status: completed
  - id: pages-static
    content: Implement [locale]/ landing (conversion sections per plan), [locale]/shop, [locale]/product/[slug]; optional static trust/FAQ/policy stubs; generateStaticParams for locales + slugs
    status: completed
  - id: mock-pages
    content: Cart + checkout mocks; policy/FAQ/size-guide stub routes; footer with policy links; nav + locale switcher via localized Links only—placeholder copy, no forms that submit
    status: completed
  - id: dark-ui
    content: Implement design tokens in globals.css + Tailwind theme extension; docs/THEME.md + docs/LANDING.md (conversion checklist); decorative controls non-interactive
    status: completed
  - id: build
    content: Run npm run build and fix until passing
    status: completed
isProject: false
---

