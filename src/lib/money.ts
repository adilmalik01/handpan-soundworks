import type { Locale } from "@/i18n/config";

export function money(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "zh" ? "zh-CN" : "en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}
