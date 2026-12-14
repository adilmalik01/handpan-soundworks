"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import { ui } from "@/content/ui";

function SocialIcon({ name }: { name: string }) {
  const common = {
    className: "h-[18px] w-[18px]",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "Facebook") {
    return (
      <svg {...common}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (name === "Instagram") {
    return (
      <svg {...common}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (name === "LinkedIn") {
    return (
      <svg {...common}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const copy = ui.footer;
  const [done, setDone] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") || "");
    const key = "hs-newsletter";
    const current = JSON.parse(localStorage.getItem(key) || "[]") as string[];
    localStorage.setItem(key, JSON.stringify([email, ...current].slice(0, 50)));
    setDone(true);
  }

  const columns = [
    { title: copy.company[locale], links: ui.companyLinks },
    { title: copy.categories[locale], links: ui.categoryLinks },
    { title: copy.models[locale], links: ui.modelLinks },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.jpg"
              alt=""
              width={46}
              height={46}
              className="h-[46px] w-[46px] rounded-full object-cover"
            />
            <p className="text-lg font-semibold tracking-tight">{ui.brandShort}</p>
          </div>
          <p className="mt-5 text-sm leading-6 text-white/70">{copy.blurb[locale]}</p>
          <p className="mt-3 text-sm leading-6 text-white/50">{copy.trust[locale]}</p>
          <div className="mt-6 flex gap-2.5">
            {copy.social.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.name}
                className={`grid h-9 w-9 place-items-center rounded-full border transition ${
                  index === 0
                    ? "border-amber bg-amber text-white hover:bg-amber-deep"
                    : "border-white/30 text-white hover:border-amber hover:text-amber"
                }`}
              >
                <SocialIcon name={item.name} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <p className="text-sm font-semibold text-white">{column.title}</p>
            <ul className="mt-4 grid gap-2.5">
              {column.links.map((item) => (
                <li key={item.href}>
                  <Link href={lp(locale, item.href)} className="text-sm text-white/70 transition hover:text-amber">
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-sm font-semibold text-white">{copy.contact[locale]}</p>
          <ul className="mt-4 grid gap-3 text-sm text-white/70">
            <li>
              <a className="transition hover:text-amber" href={`mailto:${copy.email}`}>
                {copy.email}
              </a>
            </li>
            <li>
              <a className="transition hover:text-amber" href="tel:+31123456789">
                {copy.phone}
              </a>
            </li>
            <li>{copy.address[locale]}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <p className="font-medium text-white">{copy.updates[locale]}</p>
            <p className="mt-1 max-w-xl text-sm text-white/55">{copy.updatesLead[locale]}</p>
          </div>
          {done ? (
            <p className="text-sm text-amber" role="status">
              {copy.subscribed[locale]}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="flex w-full max-w-md gap-2">
              <label className="sr-only" htmlFor="newsletter-email">
                {copy.emailPlaceholder[locale]}
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder={copy.emailPlaceholder[locale]}
                className="h-12 flex-1 rounded-md border border-white/15 bg-white/5 px-4 text-sm text-white outline-none placeholder:text-white/40 focus:border-amber"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-md bg-amber px-5 text-sm font-semibold text-white transition hover:bg-amber-deep"
              >
                {copy.subscribe[locale]}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-3 px-5 py-5 text-sm text-white/50 md:flex-row md:items-center md:justify-between md:px-8">
          <p>{copy.rights[locale]}</p>
          <nav className="flex flex-wrap gap-4" aria-label="Legal">
            <Link href={lp(locale, "/privacy")} className="hover:text-white">
              {copy.privacy[locale]}
            </Link>
            <Link href={lp(locale, "/terms")} className="hover:text-white">
              {copy.terms[locale]}
            </Link>
            <Link href={lp(locale, "/cookies")} className="hover:text-white">
              {copy.cookies[locale]}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
