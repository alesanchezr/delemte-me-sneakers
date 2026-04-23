import { getTranslations } from "next-intl/server";
import { Link } from "@/src/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";

export async function SiteHeader() {
  const t = await getTranslations("nav");
  const tMeta = await getTranslations("meta");

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-content flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-foreground"
        >
          <span
            aria-hidden
            className="inline-block h-2.5 w-2.5 rounded-full bg-primary"
          />
          {tMeta("siteName")}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            <li>
              <Link
                href="/shop"
                className="btn-ghost"
              >
                {t("shop")}
              </Link>
            </li>
            <li>
              <Link href="/faq" className="btn-ghost">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/size-guide" className="btn-ghost">
                Size
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <Link
            href="/cart"
            aria-label={t("cart")}
            className="btn-ghost inline-flex items-center gap-2"
          >
            <BagIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{t("cart")}</span>
            <span className="text-xs text-muted-foreground">(0)</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

function BagIcon({ className }: { className?: string }) {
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
      <path d="M6 7h12l-1.2 12.4a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.6L6 7Z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}
