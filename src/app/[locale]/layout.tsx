import { notFound } from "next/navigation";
import { Suspense } from "react";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { CartAddedModal } from "@/components/cart-added-modal";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { HtmlLang } from "@/components/html-lang";
import { Providers } from "@/components/providers";
import { ui } from "@/content/ui";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: value } = await params;
  if (!isLocale(value)) notFound();
  const locale: Locale = value;

  return (
    <Providers>
      <HtmlLang locale={locale} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-amber focus:px-4 focus:py-2"
      >
        {ui.skip[locale]}
      </a>
      <Suspense fallback={<div className="fixed inset-x-0 top-0 z-50 h-[72px] bg-ink" />}>
        <Header locale={locale} />
      </Suspense>
      <div id="main" className="pt-[72px]">
        {children}
      </div>
      <Footer locale={locale} />
      <CartAddedModal locale={locale} />
    </Providers>
  );
}
