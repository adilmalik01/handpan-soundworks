import { notFound } from "next/navigation";
import { ShopPage } from "@/components/shop-page";
import { categories, type Category } from "@/data/products";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export function generateStaticParams() {
  return categories.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!isLocale(locale) || !category) return {};
  return pageMeta(locale, `/category/${slug}`, category.label[locale], category.blurb[locale]);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!isLocale(locale) || !category) notFound();
  return <ShopPage locale={locale} initialCategory={category.slug as Category} />;
}
