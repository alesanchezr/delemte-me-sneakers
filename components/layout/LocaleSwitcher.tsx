"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/src/i18n/navigation";
import { routing } from "@/src/i18n/routing";
import Link from "next/link";

export function LocaleSwitcher() {
  const t = useTranslations("locale");
  const active = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="flex items-center rounded-md border border-border bg-card/60 p-0.5 text-xs font-semibold"
    >
      {routing.locales.map((locale) => {
        const isActive = locale === active;
        const href = `/${locale}${pathname === "/" ? "" : pathname}`;
        return (
          <Link
            key={locale}
            href={href}
            aria-current={isActive ? "true" : undefined}
            className={
              isActive
                ? "rounded px-2 py-1 bg-foreground text-background"
                : "rounded px-2 py-1 text-muted-foreground transition-colors hover:text-foreground"
            }
          >
            {t(locale)}
          </Link>
        );
      })}
    </div>
  );
}
