import { getTranslations } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const tMeta = await getTranslations("meta");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-border bg-card/40">
      <div className="container-content grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em]">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-primary" />
            {tMeta("siteName")}
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            {t("tagline")}
          </p>
          <PaymentsStrip label={t("paymentsLabel")} />
        </div>

        <FooterColumn title={t("shop")}>
          <FooterLink href="/shop">{t("allSneakers")}</FooterLink>
          <FooterLink href="/shop">{t("bestsellers")}</FooterLink>
          <FooterLink href="/shop">{t("newArrivals")}</FooterLink>
        </FooterColumn>

        <FooterColumn title={t("help")}>
          <FooterLink href="/shipping">{t("shipping")}</FooterLink>
          <FooterLink href="/returns">{t("returns")}</FooterLink>
          <FooterLink href="/size-guide">{t("sizeGuide")}</FooterLink>
          <FooterLink href="/faq">{t("faq")}</FooterLink>
        </FooterColumn>

        <FooterColumn title={t("legal")}>
          <FooterLink href="/privacy">{t("privacy")}</FooterLink>
          <FooterLink href="/terms">{t("terms")}</FooterLink>
        </FooterColumn>
      </div>

      <div className="border-t border-border">
        <div className="container-content flex flex-col gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {tMeta("siteName")}. {t("rights")}
          </p>
          <p className="text-[11px] uppercase tracking-widest">
            Static UI / UX handoff · demo only
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
        {title}
      </h3>
      <ul className="mt-4 space-y-2 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="link-muted">
        {children}
      </Link>
    </li>
  );
}

function PaymentsStrip({ label }: { label: string }) {
  const marks = ["VISA", "MC", "AMEX", "APPLE PAY"];
  return (
    <div className="mt-6">
      <span className="sr-only">{label}</span>
      <ul className="flex flex-wrap items-center gap-2" aria-label={label}>
        {marks.map((m) => (
          <li
            key={m}
            className="rounded border border-border bg-background/50 px-2 py-1 text-[10px] font-semibold tracking-widest text-muted-foreground"
            aria-hidden
          >
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}
