"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import { ui } from "@/content/ui";
import { products } from "@/data/products";
import { money } from "@/lib/money";
import { useCart } from "./cart-context";
import { Icon } from "./icons";

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const { count } = useCart();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const [shopOpen, setShopOpen] = useState(false);
  const [query, setQuery] = useState("");
  const open = menuPath === pathname;
  const searchOpen = searchPath === pathname;

  useEffect(() => {
    document.body.style.overflow = open || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, searchOpen]);

  function switchHref(next: Locale) {
    const parts = pathname.split("/");
    if (parts[1] === "en" || parts[1] === "zh") parts[1] = next;
    else parts.splice(1, 0, next);
    const href = parts.join("/");
    return href || `/${next}`;
  }

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (needle.length < 1) return products.slice(0, 5);
    return products
      .filter((item) =>
        `${item.name.en} ${item.name.zh} ${item.summary.en} ${item.summary.zh}`
          .toLowerCase()
          .includes(needle),
      )
      .slice(0, 6);
  }, [query]);

  const linkClass = (href: string) => {
    const full = lp(locale, href);
    const active = pathname === full || (href !== "/" && pathname.startsWith(full));
    return `text-[15px] font-medium transition hover:text-amber ${active ? "text-amber" : "text-white"}`;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-header text-white">
      <div className="mx-auto flex h-[72px] w-full max-w-[1360px] items-center gap-6 px-5 md:px-8">
        <Link href={lp(locale)} className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/images/logo.jpg"
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover"
          />
          <span className="text-[17px] font-semibold tracking-tight">{ui.brandShort}</span>
        </Link>

        <nav className="ml-4 hidden items-center gap-6 lg:flex" aria-label="Primary">
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <Link href={lp(locale, "/shop")} className={`${linkClass("/shop")} inline-flex items-center gap-1`}>
              {ui.shop[locale]}
              <span className="text-[10px] opacity-70">▾</span>
            </Link>
            <div
              className={`absolute left-0 top-full w-72 pt-3 transition ${shopOpen ? "visible opacity-100" : "invisible opacity-0"}`}
            >
              <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-2 shadow-2xl">
                {ui.shopMenu.map((item) => (
                  <Link
                    key={item.href}
                    href={lp(locale, item.href)}
                    className="block rounded-xl px-3 py-2.5 text-sm text-white/90 transition hover:bg-white/5 hover:text-amber"
                  >
                    {item.label[locale]}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {ui.nav
            .filter((item) => item.href !== "/shop")
            .map((item) => (
              <Link key={item.href} href={lp(locale, item.href)} className={linkClass(item.href)}>
                {item.label[locale]}
              </Link>
            ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <div className="mr-1 hidden items-center rounded-full border border-white/15 p-0.5 text-xs font-semibold sm:flex" aria-label={ui.language[locale]}>
            {(["en", "zh"] as const).map((item) => (
              <Link
                key={item}
                href={switchHref(item)}
                hrefLang={item === "zh" ? "zh-CN" : "en"}
                className={`rounded-full px-2.5 py-1 transition ${item === locale ? "bg-white text-ink" : "text-white/70 hover:text-white"}`}
              >
                {item === "en" ? "EN" : "中文"}
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10"
            aria-label={ui.search[locale]}
            onClick={() => setSearchPath(pathname)}
          >
            <Icon name="search" />
          </button>
          <Link
            href={lp(locale, "/account")}
            className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10"
            aria-label={ui.account[locale]}
          >
            <Icon name="user" />
          </Link>
          <Link
            href={lp(locale, "/cart")}
            className="relative grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10"
            aria-label={ui.cart[locale]}
          >
            <Icon name="cart" />
            {count > 0 ? (
              <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-amber px-1 text-[10px] font-bold text-white">
                {count}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10 lg:hidden"
            aria-label={open ? ui.closeMenu[locale] : ui.openMenu[locale]}
            aria-expanded={open}
            onClick={() => setMenuPath(open ? null : pathname)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 top-[72px] z-50 bg-ink lg:hidden">
          <nav className="flex h-full flex-col gap-1 overflow-y-auto px-6 py-6" aria-label="Mobile">
            <div className="mb-4 flex w-fit rounded-full border border-white/15 p-0.5 text-sm font-semibold">
              {(["en", "zh"] as const).map((item) => (
                <Link
                  key={item}
                  href={switchHref(item)}
                  className={`rounded-full px-4 py-1.5 ${item === locale ? "bg-white text-ink" : "text-white/70"}`}
                >
                  {item === "en" ? "EN" : "中文"}
                </Link>
              ))}
            </div>
            {ui.nav.map((item) => (
              <Link key={item.href} href={lp(locale, item.href)} className="border-b border-white/10 py-4 text-2xl font-medium">
                {item.label[locale]}
              </Link>
            ))}
            <div className="mt-4 grid gap-2">
              {ui.shopMenu.map((item) => (
                <Link key={item.href} href={lp(locale, item.href)} className="text-white/70">
                  {item.label[locale]}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      ) : null}

      {searchOpen ? (
        <div className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-sm" onClick={() => setSearchPath(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={ui.search[locale]}
            className="mx-auto mt-[12vh] w-[min(680px,calc(100%-2rem))] rounded-3xl bg-white p-5 text-ink shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line pb-3">
              <Icon name="search" className="h-5 w-5 text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={ui.searchPlaceholder[locale]}
                className="w-full bg-transparent text-lg outline-none"
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearchPath(null);
                }}
              />
              <button type="button" aria-label={ui.closeSearch[locale]} onClick={() => setSearchPath(null)}>
                <Icon name="close" />
              </button>
            </div>
            <ul className="mt-3 max-h-[50vh] overflow-auto">
              {results.length === 0 ? (
                <li className="px-2 py-6 text-muted">{ui.noResults[locale]}</li>
              ) : (
                results.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={lp(locale, `/shop/${item.slug}`)}
                      className="flex items-center gap-3 rounded-2xl px-2 py-2 transition hover:bg-paper"
                    >
                      <Image src={item.image} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{item.name[locale]}</span>
                        <span className="text-sm text-muted">{money(item.price, locale)}</span>
                      </span>
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      ) : null}
    </header>
  );
}
