import { notFound } from "next/navigation";
import { HelpView } from "@/components/inner-pages";
import { helpPage } from "@/content/pages";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/help", helpPage.title[locale], helpPage.lead[locale]);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <HelpView locale={locale} />;
}
