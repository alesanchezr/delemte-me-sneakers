import { PolicyPage } from "@/components/layout/PolicyPage";
import type { Locale } from "@/src/i18n/routing";

export default async function ShippingPolicy({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return <PolicyPage locale={locale} policyKey="shipping" />;
}
