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
  const t = await getTranslations({ locale, namespace: "meta.checkout" });
  return { title: t("title"), description: t("description") };
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("checkout");

  const items = products.slice(0, 2);
  const subtotal = items.reduce((s, p, i) => s + p.price * (i === 0 ? 1 : 2), 0);

  return (
    <section className="section">
      <div className="container-content">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {t("title")}
            </h1>
            <p className="mt-3 max-w-xl text-muted-foreground">
              {t("subtitle")}
            </p>
          </div>
          <Link href="/cart" className="link-muted text-sm">
            ← {t("backToCart")}
          </Link>
        </header>

        <div
          role="group"
          aria-label={t("title")}
          className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]"
        >
          <div className="space-y-8">
            <Fieldset title={t("contact")}>
              <Field label={t("email")} type="email" placeholder="you@example.com" />
            </Fieldset>

            <Fieldset title={t("shipping")}>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t("firstName")} />
                <Field label={t("lastName")} />
              </div>
              <Field label={t("address")} />
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label={t("city")} />
                <Field label={t("postal")} />
                <Field label={t("country")} defaultValue="United States" />
              </div>
            </Fieldset>

            <Fieldset title={t("payment")} note={t("paymentNote")}>
              <Field label={t("cardNumber")} placeholder="4242 4242 4242 4242" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t("expiry")} placeholder="12 / 28" />
                <Field label={t("cvc")} placeholder="123" />
              </div>
            </Fieldset>

            <button
              type="button"
              disabled
              aria-disabled="true"
              className="btn-disabled w-full sm:w-auto"
            >
              {t("placeOrder")}
            </button>
            <p className="text-xs text-muted-foreground">{t("disclaimer")}</p>
          </div>

          <aside className="h-fit rounded-lg border border-border bg-card p-6">
            <h2 className="text-sm font-semibold uppercase tracking-widest">
              {t("order")}
            </h2>
            <ul className="mt-5 space-y-4">
              {items.map((p, i) => {
                const qty = i === 0 ? 1 : 2;
                return (
                  <li key={p.id} className="flex gap-3">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md bg-muted">
                      <Image
                        src={p.images[0].src}
                        alt={p.images[0].alt[locale]}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold">
                          {p.name[locale]}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          × {qty}
                        </p>
                      </div>
                      <p className="whitespace-nowrap text-sm">
                        {formatPrice(p.price * qty, p.currency, locale)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="my-5 h-px bg-border" />
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal, "USD", locale)}</dd>
              </div>
              <div className="flex items-center justify-between text-base font-semibold">
                <dt>Total</dt>
                <dd>{formatPrice(subtotal, "USD", locale)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Fieldset({
  title,
  children,
  note,
}: {
  title: string;
  children: React.ReactNode;
  note?: string;
}) {
  return (
    <fieldset className="rounded-lg border border-border bg-card p-6">
      <legend className="px-2 text-sm font-semibold uppercase tracking-widest text-foreground">
        {title}
      </legend>
      {note && <p className="mt-3 text-xs text-muted-foreground">{note}</p>}
      <div className="mt-4 space-y-4">{children}</div>
    </fieldset>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  defaultValue,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground">
      {label}
      <input
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-label={label}
        className="mt-1.5 w-full rounded-md border border-border bg-background/60 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
      />
    </label>
  );
}
