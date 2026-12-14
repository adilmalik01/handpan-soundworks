import type { MetadataRoute } from "next";
import { locales, lp } from "@/i18n/config";
import { products } from "@/data/products";
import { newsArticles, partnerships } from "@/content/pages";
import { categories } from "@/data/products";

const origin = "https://handpan-soundworks.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/shop",
    "/about",
    "/partner",
    "/news",
    "/faq",
    "/help",
    "/scale-library",
    "/cart",
    "/account",
    "/privacy",
    "/terms",
    "/cookies",
    ...products.map((item) => `/shop/${item.slug}`),
    ...categories.map((item) => `/category/${item.slug}`),
    ...newsArticles.map((item) => `/news/${item.slug}`),
    ...partnerships.map((item) => `/partnership/${item.slug}`),
  ];

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${origin}${lp(locale, path)}`,
      alternates: {
        languages: {
          en: `${origin}${lp("en", path)}`,
          "zh-CN": `${origin}${lp("zh", path)}`,
        },
      },
    })),
  );
}
