import type { Locale } from "@/src/i18n/routing";

export function formatPrice(
  amount: number,
  currency: "USD",
  locale: Locale
): string {
  const loc = locale === "es" ? "es-ES" : "en-US";
  return new Intl.NumberFormat(loc, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
