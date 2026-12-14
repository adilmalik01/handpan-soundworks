import { notFound } from "next/navigation";
import { HomePage } from "@/components/home-page";
import { home } from "@/content/home";
import { isLocale } from "@/i18n/config";
import { pageMeta } from "@/i18n/meta";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = locale === "zh" ? "专业手碟制造与供应" : "Professional Handpan Manufacturing & Supply";
  return pageMeta(locale, "/", title, home.heroBody[locale]);
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/life/workshop.png"
        fetchPriority="high"
        imageSizes="100vw"
      />
      <HomePage locale={locale} />
    </>
  );
}
