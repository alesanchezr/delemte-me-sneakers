import Image from "next/image";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";
import { products } from "@/lib/data/products";
import { formatPrice } from "@/lib/format";
import type { Locale } from "@/src/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.cart" });
  return { title: t("title"), description: t("description") };
}

export default async function CartPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("cart");

  const lineItems = products.slice(0, 2).map((p, i) => ({
    product: p,
    size: p.sizes[Math.floor(p.sizes.length / 2)],
    qty: i === 0 ? 1 : 2,
  }));

  const subtotal = lineItems.reduce(
    (sum, li) => sum + li.product.price * li.qty,
    0
  );

  return (
    <section className="section">
      <div className="container-content">
        <header className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
        </header>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
          <ul className="divide-y divide-border rounded-lg border border-border bg-card">
            {lineItems.map(({ product, size, qty }) => (
              <li key={product.id} className="flex gap-4 p-5">
                <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={product.images[0].src}
                    alt={product.images[0].alt[locale]}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {product.brand}
                      </p>
                      <Link
                        href={`/product/${product.slug}`}
                        className="text-sm font-semibold text-foreground hover:underline"
                      >
                        {product.name[locale]}
                      </Link>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {product.colorway[locale]}
                      </p>
                    </div>
                    <p className="whitespace-nowrap text-sm font-semibold">
                      {formatPrice(
                        product.price * qty,
                        product.currency,
                        locale
                      )}
                    </p>
                  </div>
                  <dl className="mt-auto grid grid-cols-2 gap-3 text-xs text-muted-foreground">
                    <div>
                      <dt className="uppercase tracking-widest">{t("size")}</dt>
                      <dd className="mt-1 text-foreground">{size}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-widest">{t("qty")}</dt>
                      <dd className="mt-1 text-foreground">{qty}</dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-lg border border-border bg-card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest">
              {t("summary")}
            </h2>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-muted-foreground">{t("subtotal")}</dt>
                <dd>{formatPrice(subtotal, "USD", locale)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-muted-foreground">{t("shipping")}</dt>
                <dd>{t("shippingFree")}</dd>
              </div>
              <div className="my-2 h-px bg-border" />
              <div className="flex items-center justify-between text-base font-semibold">
                <dt>{t("estimatedTotal")}</dt>
                <dd>{formatPrice(subtotal, "USD", locale)}</dd>
              </div>
            </dl>
            <Link
              href="/checkout"
              className="btn-primary mt-6 w-full"
            >
              {t("checkout")}
            </Link>
            <p className="mt-4 text-xs text-muted-foreground">
              {t("disclaimer")}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
