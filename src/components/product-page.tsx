"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import { categoryLabel, products, type Product } from "@/data/products";
import { money } from "@/lib/money";
import { ui } from "@/content/ui";
import { shopCopy } from "@/content/pages";
import { useCart } from "./cart-context";
import { PageBanner } from "./page-banner";

export function ProductPage({ locale, product }: { locale: Locale; product: Product }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"description" | "specs" | "reviews">("description");
  const related = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 4);

  const specs = [
    { label: locale === "zh" ? "分类" : "Collection", value: categoryLabel(product.category, locale) },
    product.notes ? { label: locale === "zh" ? "音数" : "Notes", value: String(product.notes) } : null,
    product.frequency ? { label: locale === "zh" ? "频率" : "Frequency", value: product.frequency } : null,
    product.material
      ? { label: locale === "zh" ? "材质" : "Material", value: shopCopy.stainless[locale] }
      : null,
    {
      label: locale === "zh" ? "尺寸" : "Dimensions",
      value: locale === "zh" ? "标准手碟尺寸" : "Standard handpan shell",
    },
    {
      label: locale === "zh" ? "保修" : "Warranty",
      value: locale === "zh" ? "结构 24 个月" : "24-month structure",
    },
  ].filter((item): item is { label: string; value: string } => Boolean(item));

  const tabs = [
    { id: "description" as const, label: locale === "zh" ? "描述" : "Description" },
    { id: "specs" as const, label: locale === "zh" ? "规格" : "Additional information" },
    { id: "reviews" as const, label: locale === "zh" ? "评价" : "Reviews" },
  ];

  return (
    <div className="bg-white">
      <PageBanner
        title={product.name[locale]}
        lead={product.summary[locale]}
        image="/images/banners/banner-11.png"
        eyebrow={categoryLabel(product.category, locale)}
      />
      <div className="mx-auto w-full max-w-[1100px] px-5 py-10 md:px-8 md:py-14">
        <p className="text-sm text-muted">
          <Link href={lp(locale)} className="hover:text-ink">
            {locale === "zh" ? "首页" : "Home"}
          </Link>
          {" / "}
          <Link href={lp(locale, "/shop")} className="hover:text-ink">
            {ui.shop[locale]}
          </Link>
          {" / "}
          {product.name[locale]}
        </p>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden rounded-full bg-[#f5f5f5] shadow-[0_18px_40px_rgba(0,0,0,0.1)]">
            <Image
              src={product.image}
              alt={product.name[locale]}
              fill
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              {categoryLabel(product.category, locale)}
            </p>
            <h1 className="mt-3 text-[32px] font-bold tracking-tight text-ink md:text-[40px]">
              {product.name[locale]}
            </h1>
            <p className="mt-5 text-[28px] font-semibold text-ink">{money(product.price, locale)}</p>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-muted">{product.summary[locale]}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <label className="flex h-12 items-center gap-3 rounded-md border border-line px-3">
                <span className="text-sm text-muted">{locale === "zh" ? "数量" : "Qty"}</span>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={qty}
                  onChange={(event) => setQty(Math.max(1, Number(event.target.value) || 1))}
                  className="w-14 bg-transparent text-center outline-none"
                />
              </label>
              <button
                type="button"
                onClick={() => add(product.slug, qty)}
                className="inline-flex h-12 items-center justify-center rounded-md bg-amber px-7 text-[15px] font-semibold text-white transition hover:bg-amber-deep"
              >
                {shopCopy.add[locale]}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-line">
          <div className="flex flex-wrap gap-6 border-b border-line">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`relative py-4 text-sm font-semibold transition ${
                  tab === item.id ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
                {tab === item.id ? (
                  <span className="absolute inset-x-0 -bottom-px h-0.5 bg-amber" aria-hidden />
                ) : null}
              </button>
            ))}
          </div>

          <div className="py-8">
            {tab === "description" ? (
              <p className="max-w-3xl text-[15px] leading-8 text-muted">{product.description[locale]}</p>
            ) : null}
            {tab === "specs" ? (
              <dl className="max-w-xl divide-y divide-line border border-line">
                {specs.map((spec) => (
                  <div key={spec.label} className="grid grid-cols-2 gap-4 px-4 py-3 text-sm">
                    <dt className="text-muted">{spec.label}</dt>
                    <dd className="font-medium text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {tab === "reviews" ? (
              <p className="text-[15px] leading-7 text-muted">
                {locale === "zh"
                  ? "目前还没有公开评价。合作伙伴可以在交付后留下反馈。"
                  : "No public reviews yet. Partners can leave feedback after delivery."}
              </p>
            ) : null}
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-8 border-t border-line pt-12">
            <h2 className="text-center text-2xl font-bold tracking-tight">
              {locale === "zh" ? "相关产品" : "Related Products"}
            </h2>
            <span className="mx-auto mt-3 mb-10 block h-[3px] w-9 rounded-full bg-amber" aria-hidden />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <Link key={item.slug} href={lp(locale, `/shop/${item.slug}`)} className="group text-center">
                  <div className="relative mx-auto h-[160px] w-[160px] overflow-hidden rounded-full bg-[#f5f5f5] shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
                    <Image src={item.image} alt="" fill sizes="160px" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-4 min-h-10 text-[14px] font-semibold leading-snug text-ink">{item.name[locale]}</p>
                  <p className="mt-1 text-sm text-[#888]">{money(item.price, locale)}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
