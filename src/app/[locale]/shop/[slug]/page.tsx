import { notFound } from "next/navigation";
import { ProductPage } from "@/components/product-page";
import { getProduct, products } from "@/data/products";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) return {};
  return pageMeta(locale, `/shop/${slug}`, product.name[locale], product.summary[locale]);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) notFound();
  return <ProductPage locale={locale} product={product} />;
}
