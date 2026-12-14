"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import { shopCopy } from "@/content/pages";
import { categories, products, type Category } from "@/data/products";
import { money } from "@/lib/money";
import { ui } from "@/content/ui";

export function ShopPage({
  locale,
  initialCategory,
}: {
  locale: Locale;
  initialCategory?: Category;
}) {
  const copy = shopCopy;
  const [category, setCategory] = useState<Category | "all">(initialCategory ?? "all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("featured");

  const visible = useMemo(() => {
    const min = minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === "" ? null : Number(maxPrice);
    const list = products.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (min !== null && !Number.isNaN(min) && item.price < min) return false;
      if (max !== null && !Number.isNaN(max) && item.price > max) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [category, minPrice, maxPrice, sort]);

  const activeCategory = categories.find((item) => item.slug === category);

  return (
    <div className="bg-white">
      <section className="border-b border-line px-5 py-10 md:px-8 md:py-14">
        <div className="mx-auto w-full max-w-[1200px] text-center">
          <p className="text-sm text-muted">
            <Link href={lp(locale)} className="hover:text-ink">
              {locale === "zh" ? "首页" : "Home"}
            </Link>
            {" / "}
            {copy.title[locale]}
          </p>
          <h1 className="mt-3 text-[32px] font-bold tracking-tight text-ink md:text-[40px]">
            {activeCategory ? activeCategory.label[locale] : copy.title[locale]}
          </h1>
          <span className="mx-auto mt-3 block h-[3px] w-10 rounded-full bg-amber" aria-hidden />
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-muted">
            {activeCategory ? activeCategory.blurb[locale] : copy.lead[locale]}
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1200px] gap-8 px-5 py-12 md:px-8 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-[14px] border border-line bg-[#fafafa] p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-ink">{copy.filters[locale]}</h2>
            <button
              type="button"
              onClick={() => {
                setCategory(initialCategory ?? "all");
                setMinPrice("");
                setMaxPrice("");
                setSort("featured");
              }}
              className="text-sm font-medium text-amber-deep"
            >
              {copy.clear[locale]}
            </button>
          </div>

          <p className="mt-6 text-sm font-semibold text-ink">{locale === "zh" ? "分类" : "Categories"}</p>
          <ul className="mt-3 grid gap-1.5">
            <li>
              <button
                type="button"
                onClick={() => setCategory("all")}
                className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                  category === "all" ? "bg-amber text-white" : "text-muted hover:bg-white hover:text-ink"
                }`}
              >
                {locale === "zh" ? "全部" : "All products"}
              </button>
            </li>
            {categories.map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => setCategory(item.slug)}
                  className={`w-full rounded-md px-3 py-2 text-left text-sm transition ${
                    category === item.slug ? "bg-amber text-white" : "text-muted hover:bg-white hover:text-ink"
                  }`}
                >
                  {item.label[locale]}
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm font-semibold text-ink">{copy.price[locale]}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <input
              inputMode="numeric"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="Min"
              className="rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-amber"
            />
            <input
              inputMode="numeric"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="Max"
              className="rounded-md border border-line bg-white px-3 py-2 text-sm outline-none focus:border-amber"
            />
          </div>
        </aside>

        <div>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              {copy.showing[locale]} {visible.length} {copy.results[locale]}
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-muted">{copy.sortLabel[locale]}</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="rounded-md border border-line bg-white px-3 py-2 outline-none focus:border-amber"
              >
                {copy.sorts.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label[locale]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {visible.length === 0 ? (
            <p className="rounded-[14px] bg-[#f6f6f6] px-6 py-16 text-center text-muted">{copy.empty[locale]}</p>
          ) : (
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((item) => (
                <Link
                  key={item.slug}
                  href={lp(locale, `/shop/${item.slug}`)}
                  className="group text-center"
                >
                  <div className="relative mx-auto h-[200px] w-[200px] overflow-hidden rounded-full bg-[#f5f5f5] shadow-[0_10px_28px_rgba(0,0,0,0.08)]">
                    <Image
                      src={item.image}
                      alt={item.name[locale]}
                      fill
                      sizes="200px"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h2 className="mt-5 min-h-12 px-2 text-[15px] font-semibold leading-snug text-ink">
                    {item.name[locale]}
                  </h2>
                  <p className="mt-2 text-[14px] font-medium text-[#888]">{money(item.price, locale)}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-amber-deep">
                    {ui.viewDetails[locale]} →
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-ink px-5 py-16 text-white md:px-8">
        <div className="mx-auto flex w-full max-w-[980px] flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <div className="flex-1">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              {locale === "zh" ? "开始一次合作对话" : "Start a Partnership Conversation"}
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-white/70">
              {locale === "zh"
                ? "把数量、音阶和你的销售方式告诉我们。报价会按真实合作来写。"
                : "Tell us the quantity, the scales, and how you sell. Quotes follow the partnership, not the catalogue alone."}
            </p>
          </div>
          <Link
            href={lp(locale, "/partner")}
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-md bg-amber px-6 font-semibold text-white transition hover:bg-amber-deep"
          >
            {locale === "zh" ? "了解合作方式" : "Explore Partnership Options"}
          </Link>
        </div>
      </section>
    </div>
  );
}
