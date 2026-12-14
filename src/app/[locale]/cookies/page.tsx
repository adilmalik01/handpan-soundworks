import { notFound } from "next/navigation";
import { LegalView } from "@/components/inner-pages";
import { legalPages } from "@/content/pages";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMeta(locale, "/cookies", legalPages.cookies.title[locale], legalPages.cookies.sections[0].body[locale]);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LegalView locale={locale} page="cookies" />;
}
