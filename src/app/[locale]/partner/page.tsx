import { notFound } from "next/navigation";
import { PartnerView } from "@/components/inner-pages";
import { partnerPage } from "@/content/pages";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/partner", partnerPage.title[locale], partnerPage.lead[locale]);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PartnerView locale={locale} />;
}
