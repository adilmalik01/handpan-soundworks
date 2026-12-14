"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import { getProduct } from "@/data/products";
import { money } from "@/lib/money";
import { ui } from "@/content/ui";
import { useCart } from "./cart-context";

export function CartAddedModal({ locale }: { locale: Locale }) {
  const { added, dismissAdded, count } = useCart();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const product = added ? getProduct(added.slug) : null;

  useEffect(() => {
    if (!added) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissAdded();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [added, dismissAdded]);

  if (!added || !product) return null;

  const lineTotal = product.price * added.qty;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-4 sm:items-center" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
        aria-label={ui.addedClose[locale]}
        onClick={dismissAdded}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-[440px] overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <p id={titleId} className="text-lg font-bold tracking-tight text-ink">
              {ui.addedTitle[locale]}
            </p>
            <p className="mt-1 text-sm text-muted">
              {count} {locale === "zh" ? "件在清单中" : count === 1 ? "item in your list" : "items in your list"}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={dismissAdded}
            className="grid h-9 w-9 place-items-center rounded-full text-muted transition hover:bg-paper hover:text-ink"
            aria-label={ui.addedClose[locale]}
          >
            <span aria-hidden className="text-xl leading-none">
              ×
            </span>
          </button>
        </div>

        <div className="grid grid-cols-[88px_1fr] gap-4 px-5 py-5">
          <div className="relative aspect-square overflow-hidden rounded-full bg-paper">
            <Image src={product.image} alt="" fill className="object-cover" sizes="88px" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-semibold text-ink">{product.name[locale]}</p>
            <p className="mt-1 text-sm text-muted">
              {ui.addedQty[locale]} {added.qty} · {money(product.price, locale)}
            </p>
            <p className="mt-2 text-base font-semibold text-amber-deep">{money(lineTotal, locale)}</p>
          </div>
        </div>

        <div className="grid gap-3 border-t border-line bg-[#fafafa] px-5 py-4 sm:grid-cols-2">
          <Link
            href={lp(locale, "/cart")}
            onClick={dismissAdded}
            className="inline-flex h-12 items-center justify-center rounded-md bg-amber px-4 text-sm font-semibold text-white transition hover:bg-amber-deep"
          >
            {ui.addedView[locale]}
          </Link>
          <button
            type="button"
            onClick={dismissAdded}
            className="inline-flex h-12 items-center justify-center rounded-md border border-line bg-white px-4 text-sm font-semibold text-ink transition hover:border-ink/30"
          >
            {ui.addedContinue[locale]}
          </button>
        </div>
      </div>
    </div>
  );
}
