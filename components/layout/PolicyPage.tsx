import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/src/i18n/routing";

type PolicyKey = "shipping" | "returns" | "privacy" | "terms";

export async function PolicyPage({
  locale,
  policyKey,
}: {
  locale: Locale;
  policyKey: PolicyKey;
}) {
  setRequestLocale(locale);
  const t = await getTranslations(`policy.${policyKey}`);
  const sections = t.raw("sections") as { heading: string; body: string }[];

  return (
    <article className="section">
      <div className="container-content max-w-3xl">
        <header>
          <p className="eyebrow">Policy</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">{t("updated")}</p>
        </header>
        <div className="mt-10 space-y-10">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-xl font-semibold text-foreground">
                {s.heading}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {s.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
