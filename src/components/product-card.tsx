"use client";

import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import { shopCopy } from "@/content/pages";
import type { Product } from "@/data/products";
import { money } from "@/lib/money";
import { useCart } from "./cart-context";

const sizes = {
  sm: { box: "h-[160px] w-[160px]", image: "160px", title: "text-[14px] min-h-10" },
  md: { box: "h-[180px] w-[180px]", image: "180px", title: "text-[15px] min-h-10" },
  lg: { box: "h-[200px] w-[200px]", image: "200px", title: "text-[15px] min-h-12" },
} as const;

export function ProductCard({
  locale,
  product,
  size = "lg",
  className = "",
}: {
  locale: Locale;
  product: Product;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const { add } = useCart();
  const dim = sizes[size];

  return (
    <article className={`group text-center ${className}`}>
      <Link href={lp(locale, `/shop/${product.slug}`)} className="block">
        <div
          className={`relative mx-auto overflow-hidden rounded-full bg-[#f5f5f5] shadow-[0_10px_28px_rgba(0,0,0,0.08)] ${dim.box}`}
        >
          <Image
            src={product.image}
            alt={product.name[locale]}
            fill
            sizes={dim.image}
            quality={70}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <h2 className={`mt-4 px-2 font-semibold leading-snug text-ink ${dim.title}`}>
          {product.name[locale]}
        </h2>
        <p className="mt-1.5 text-[14px] font-medium text-[#888]">{money(product.price, locale)}</p>
      </Link>
      <button
        type="button"
        onClick={() => add(product.slug, 1)}
        className="mt-3 inline-flex h-10 items-center justify-center rounded-md bg-amber px-4 text-sm font-semibold text-white transition hover:bg-amber-deep"
      >
        {shopCopy.add[locale]}
      </button>
    </article>
  );
}
