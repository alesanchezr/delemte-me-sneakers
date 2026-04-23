import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import type { Locale } from "@/src/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.shop" });
  return { title: t("title"), description: t("description") };
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("shop");

  return (
    <section className="section">
      <div className="container-content">
        <header className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{t("subtitle")}</p>
          <p className="mt-6 text-sm text-muted-foreground">
            {t("resultCount", { count: products.length })}
          </p>
        </header>

        <div
          aria-hidden
          className="mt-8 flex flex-wrap gap-2 rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground"
          title={t("filterNotice")}
        >
          <span className="text-[11px] uppercase tracking-widest">
            Filters (preview):
          </span>
          {["All", "Runners", "Court", "Lifestyle", "High-top"].map((f) => (
            <span
              key={f}
              className="rounded-full border border-border bg-background/50 px-3 py-1 opacity-70"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              locale={locale}
              priority={i < 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
