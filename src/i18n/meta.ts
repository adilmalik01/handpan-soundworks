import type { Metadata } from "next";
import { lp, type Locale } from "./config";

const origin = "https://handpan-soundworks.com";

export function pageMeta(
  locale: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = (item: Locale) => `${origin}${lp(item, path)}`;
  return {
    title,
    description,
    alternates: {
      canonical: url(locale),
      languages: {
        en: url("en"),
        "zh-CN": url("zh"),
        "x-default": url("en"),
      },
    },
    openGraph: {
      title,
      description,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      url: url(locale),
      siteName: "Handpan Soundworks",
      type: "website",
    },
  };
}
