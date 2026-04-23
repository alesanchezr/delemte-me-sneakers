import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/src/i18n/routing";

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faq");
  const groups = t.raw("groups") as {
    heading: string;
    items: { q: string; a: string }[];
  }[];

  return (
    <article className="section">
      <div className="container-content max-w-4xl">
        <header>
          <p className="eyebrow">FAQ</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{t("subtitle")}</p>
        </header>

        <div className="mt-12 space-y-12">
          {groups.map((g) => (
            <section key={g.heading}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {g.heading}
              </h2>
              <ul className="mt-4 divide-y divide-border rounded-lg border border-border bg-card">
                {g.items.map((item) => (
                  <li key={item.q}>
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-semibold text-foreground">
                        {item.q}
                        <span
                          aria-hidden
                          className="text-muted-foreground transition-transform group-open:rotate-45"
                        >
                          +
                        </span>
                      </summary>
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
