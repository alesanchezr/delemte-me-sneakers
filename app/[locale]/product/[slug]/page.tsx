import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";
import {
  getProduct,
  getRelatedProducts,
  products,
} from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { formatPrice } from "@/lib/format";
import { routing, type Locale } from "@/src/i18n/routing";

export function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const p of products) {
      params.push({ locale, slug: p.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name[locale]} — ${product.brand}`,
    description: product.description[locale],
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations("product");
  const related = getRelatedProducts(slug, 3);

  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-border">
        <div className="container-content py-4 text-xs text-muted-foreground">
          <Link href="/shop" className="link-muted">
            ← {t("backToShop")}
          </Link>
        </div>
      </nav>

      <section className="py-10 sm:py-14">
        <div className="container-content grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            {product.images.map((img, i) => (
              <div
                key={img.src}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-muted"
              >
                <Image
                  src={img.src}
                  alt={img.alt[locale]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {product.brand}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {product.name[locale]}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {product.colorway[locale]}
            </p>
            <p className="mt-6 text-2xl font-semibold">
              {formatPrice(product.price, product.currency, locale)}
            </p>
            <p className="mt-6 max-w-prose leading-relaxed text-muted-foreground">
              {product.description[locale]}
            </p>

            <div className="mt-8">
              <div className="flex items-baseline justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-widest">
                  {t("sizes")}
                </h2>
                <span className="text-xs text-muted-foreground">
                  {t("sizesNote")}
                </span>
              </div>
              <ul
                aria-label={t("sizes")}
                className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6"
              >
                {product.sizes.map((s) => (
                  <li key={s}>
                    <span
                      aria-disabled="true"
                      className="flex h-10 cursor-not-allowed items-center justify-center rounded-md border border-border bg-background/60 text-sm text-foreground opacity-90"
                    >
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="btn-disabled"
              >
                {t("addToBagDemo")}
              </button>
              <Link href="/cart" className="btn-secondary">
                {t("addToBag")} →
              </Link>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              {t("shippingLine")} ·{" "}
              <Link href="/shipping" className="underline-offset-4 hover:underline">
                {t("shippingLink")}
              </Link>
            </p>

            <div className="mt-10 space-y-4 border-t border-border pt-8">
              <details className="group" open>
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
                  {t("details")}
                  <Plus className="h-4 w-4 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {product.description[locale]}
                </p>
              </details>
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
                  {t("materials")}
                  <Plus className="h-4 w-4 transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {t("materialsBody")}
                </p>
              </details>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section border-t border-border">
          <div className="container-content">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t("relatedTitle")}
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Plus({ className }: { className?: string }) {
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
