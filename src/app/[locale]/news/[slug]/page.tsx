import { notFound } from "next/navigation";
import { ArticleView } from "@/components/inner-pages";
import { newsArticles } from "@/content/pages";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!isLocale(locale) || !article) return {};
  return pageMeta(locale, `/news/${slug}`, article.title[locale], article.excerpt[locale]);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !newsArticles.some((item) => item.slug === slug)) notFound();
  return <ArticleView locale={locale} slug={slug} />;
}
