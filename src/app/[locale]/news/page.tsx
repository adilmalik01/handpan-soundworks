import { notFound } from "next/navigation";
import { NewsView } from "@/components/inner-pages";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = locale === "zh" ? "资讯与手记" : "News & Insights";
  const description =
    locale === "zh"
      ? "关于调音、供应，以及下单前如何读一个音阶。"
      : "Notes on tuning, supply, and how to read a scale before you order.";
  return pageMeta(locale, "/news", title, description);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <NewsView locale={locale} />;
}
