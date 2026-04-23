import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";
import type { Locale } from "@/src/i18n/routing";
import {
  getBestsellers,
  getFeaturedProducts,
} from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const featured = getFeaturedProducts(6);
  const bestsellers = getBestsellers(4);

  return (
    <>
      <Hero locale={locale} />
      <TrustStrip />
      <FeaturedSection
        eyebrow={t("featured.eyebrow")}
        title={t("featured.title")}
        subtitle={t("featured.subtitle")}
        viewAllLabel={t("featured.viewAll")}
        products={featured}
        locale={locale}
      />
      <BestsellerSection
        eyebrow={t("bestsellers.eyebrow")}
        title={t("bestsellers.title")}
        subtitle={t("bestsellers.subtitle")}
        products={bestsellers}
        locale={locale}
      />
      <Testimonials />
      <FaqSection />
      <FinalCta />
    </>
  );
}

async function Hero({ locale }: { locale: Locale }) {
  const t = await getTranslations("home.hero");
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.12),transparent_60%)]"
      />
      <div className="container-content grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h1 className="mt-4 text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            {t("subtitle")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/shop" className="btn-primary">
              {t("primaryCta")}
            </Link>
            <Link href="#featured" className="btn-secondary">
              {t("secondaryCta")}
            </Link>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 text-sm">
            <div>
              <dt className="text-muted-foreground">Pairs</dt>
              <dd className="mt-1 text-lg font-semibold">12</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Brands</dt>
              <dd className="mt-1 text-lg font-semibold">6</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Returns</dt>
              <dd className="mt-1 text-lg font-semibold">30d</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-muted">
            <Image
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80"
              alt={t("imageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

async function TrustStrip() {
  const t = await getTranslations("home.trust");
  const items = [
    { key: "shipping", icon: TruckIcon },
    { key: "returns", icon: ArrowIcon },
    { key: "authenticity", icon: ShieldIcon },
    { key: "support", icon: MessageIcon },
  ] as const;
  return (
    <section className="border-b border-border bg-card/40">
      <div className="container-content grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ key, icon: Icon }) => (
          <div key={key} className="flex items-start gap-3">
            <Icon className="mt-0.5 h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                {t(`${key}.title`)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {t(`${key}.body`)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedSection({
  eyebrow,
  title,
  subtitle,
  viewAllLabel,
  products,
  locale,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  viewAllLabel: string;
  products: ReturnType<typeof getFeaturedProducts>;
  locale: Locale;
}) {
  return (
    <section id="featured" className="section">
      <div className="container-content">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">{subtitle}</p>
          </div>
          <Link href="/shop" className="btn-secondary">
            {viewAllLabel}
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              locale={locale}
              priority={i === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BestsellerSection({
  eyebrow,
  title,
  subtitle,
  products,
  locale,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  products: ReturnType<typeof getBestsellers>;
  locale: Locale;
}) {
  return (
    <section className="section border-t border-border bg-card/30">
      <div className="container-content">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-muted-foreground">{subtitle}</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}

async function Testimonials() {
  const t = await getTranslations("home.testimonials");
  const items = t.raw("items") as { quote: string; author: string }[];
  return (
    <section className="section">
      <div className="container-content">
        <div className="max-w-2xl">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <figure
              key={i}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-6"
            >
              <div aria-hidden className="mb-4 flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, k) => (
                  <StarIcon key={k} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-foreground">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">
                {item.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

async function FaqSection() {
  const t = await getTranslations("home.faq");
  const items = t.raw("items") as { q: string; a: string }[];
  return (
    <section className="section border-t border-border bg-card/30">
      <div className="container-content grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t("title")}
          </h2>
          <Link href="/faq" className="btn-secondary mt-6">
            {t("cta")}
          </Link>
        </div>
        <div className="lg:col-span-8">
          <ul className="divide-y divide-border rounded-lg border border-border bg-card">
            {items.map((item, i) => (
              <li key={i}>
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-semibold text-foreground">
                    {item.q}
                    <PlusIcon className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-45" />
                  </summary>
                  <div className="px-5 pb-5 text-sm text-muted-foreground">
                    {item.a}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

async function FinalCta() {
  const t = await getTranslations("home.finalCta");
  return (
    <section className="section">
      <div className="container-content">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/15 via-card to-card p-10 sm:p-14">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
            <Link href="/shop" className="btn-primary mt-8">
              {t("cta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function TruckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 7h11v9H3z" />
      <path d="M14 10h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 12a8 8 0 1 0 2.3-5.6" />
      <path d="M4 4v5h5" />
    </svg>
  );
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function MessageIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 5h16v11H8l-4 4z" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="m12 3 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.9 6.1 21l1.2-6.5L2.5 9.9l6.6-.9Z" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
