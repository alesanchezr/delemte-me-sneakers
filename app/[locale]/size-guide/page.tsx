import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/src/i18n/routing";

const SIZE_ROWS = [
  { us: 6, eu: 38, uk: 5, cm: 23.5 },
  { us: 6.5, eu: 39, uk: 5.5, cm: 24 },
  { us: 7, eu: 40, uk: 6, cm: 24.5 },
  { us: 7.5, eu: 40.5, uk: 6.5, cm: 25 },
  { us: 8, eu: 41, uk: 7, cm: 25.5 },
  { us: 8.5, eu: 42, uk: 7.5, cm: 26 },
  { us: 9, eu: 42.5, uk: 8, cm: 26.5 },
  { us: 9.5, eu: 43, uk: 8.5, cm: 27 },
  { us: 10, eu: 44, uk: 9, cm: 27.5 },
  { us: 10.5, eu: 44.5, uk: 9.5, cm: 28 },
  { us: 11, eu: 45, uk: 10, cm: 28.5 },
  { us: 12, eu: 46, uk: 11, cm: 29.5 },
];

export default async function SizeGuidePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("sizeGuide");
  const tips = t.raw("tips.items") as string[];

  return (
    <article className="section">
      <div className="container-content max-w-4xl">
        <header>
          <p className="eyebrow">Fit</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{t("subtitle")}</p>
        </header>

        <p className="mt-10 leading-relaxed text-muted-foreground">
          {t("intro")}
        </p>

        <div className="mt-8 overflow-hidden rounded-lg border border-border bg-card">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-muted/50 text-xs uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">
                  {t("table.us")}
                </th>
                <th className="px-4 py-3 text-left font-semibold">
                  {t("table.eu")}
                </th>
                <th className="px-4 py-3 text-left font-semibold">
                  {t("table.uk")}
                </th>
                <th className="px-4 py-3 text-left font-semibold">
                  {t("table.cm")}
                </th>
              </tr>
            </thead>
            <tbody>
              {SIZE_ROWS.map((r) => (
                <tr
                  key={r.us}
                  className="border-t border-border hover:bg-muted/30"
                >
                  <td className="px-4 py-2.5 font-semibold">{r.us}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{r.eu}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{r.uk}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{r.cm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-semibold">{t("tips.title")}</h2>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            {tips.map((tip) => (
              <li key={tip} className="flex gap-3">
                <span
                  aria-hidden
                  className="mt-2 inline-block h-1 w-1 rounded-full bg-primary"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
