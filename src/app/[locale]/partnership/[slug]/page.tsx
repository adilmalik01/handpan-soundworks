import { notFound } from "next/navigation";
import { PartnershipView } from "@/components/inner-pages";
import { partnerships } from "@/content/pages";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export function generateStaticParams() {
  return partnerships.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const page = partnerships.find((item) => item.slug === slug);
  if (!isLocale(locale) || !page) return {};
  return pageMeta(locale, `/partnership/${slug}`, page.title[locale], page.lead[locale]);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !partnerships.some((item) => item.slug === slug)) notFound();
  return <PartnershipView locale={locale} slug={slug} />;
}
