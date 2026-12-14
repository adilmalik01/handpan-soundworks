"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import {
  about,
  accountCopy,
  cartCopy,
  faqPage,
  helpPage,
  legalPages,
  newsArticles,
  partnerPage,
  partnerships,
  scaleLibrary,
} from "@/content/pages";
import { getProduct } from "@/data/products";
import { money } from "@/lib/money";
import { useCart } from "./cart-context";
import { InquiryForm } from "./inquiry-form";
import { PageBanner } from "./page-banner";

function textOf(value: string | Record<Locale, string>, locale: Locale) {
  return typeof value === "string" ? value : value[locale];
}

function Band({
  title,
  lead,
  image = "/images/banners/banner-9.png",
  eyebrow,
}: {
  locale: Locale;
  title: string;
  lead: string;
  image?: string;
  eyebrow?: string;
}) {
  return <PageBanner title={title} lead={lead} image={image} eyebrow={eyebrow} />;
}

export function AboutView({ locale }: { locale: Locale }) {
  return (
    <div>
      <Band locale={locale} title={about.title[locale]} lead={about.lead[locale]} image="/images/banners/banner-3.png" eyebrow={locale === "zh" ? "关于我们" : "About"} />
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap gap-3 px-5 py-8 md:px-8">
        <Link href={lp(locale, "/partner")} className="inline-flex h-12 items-center rounded-md bg-amber px-5 font-semibold text-white">
          {about.primary[locale]}
        </Link>
        <Link href={lp(locale, "/shop")} className="inline-flex h-12 items-center rounded-md border border-line px-5 font-semibold">
          {about.secondary[locale]}
        </Link>
      </div>
      <section className="mx-auto grid w-full max-w-[1100px] gap-10 px-5 py-10 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-amber-deep">{about.storyKicker[locale]}</p>
          <h2 className="mt-3 text-3xl font-semibold">{about.storyTitle[locale]}</h2>
          <div className="mt-5 grid gap-4 text-[15px] leading-7 text-muted">
            {about.story.map((paragraph) => (
              <p key={paragraph.en}>{paragraph[locale]}</p>
            ))}
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-[28px]">
          <Image src="/images/diff/diff-2.png" alt="" fill className="object-cover" sizes="480px" />
        </div>
      </section>
      <section className="bg-paper px-5 py-20 md:px-8">
        <div className="mx-auto w-full max-w-[1100px]">
          <h2 className="text-3xl font-semibold">{about.diffTitle[locale]}</h2>
          <p className="mt-2 text-muted">{about.diffLead[locale]}</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {about.points.map((item) => (
              <article key={item.title.en} className="rounded-3xl bg-white p-6">
                <h3 className="text-lg font-semibold">{item.title[locale]}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto w-full max-w-[1100px] px-5 py-20 md:px-8">
        <h2 className="text-3xl font-semibold">{about.processTitle[locale]}</h2>
        <p className="mt-2 text-muted">{about.processLead[locale]}</p>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {about.steps.map((step, index) => (
            <li key={step.title.en} className="rounded-3xl border border-line p-6">
              <p className="text-3xl font-bold text-amber">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-semibold">{step.title[locale]}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{step.body[locale]}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {about.numbers.map((item) => (
            <div key={item.label.en} className="rounded-2xl bg-ink px-4 py-5 text-white">
              <p className="text-2xl font-semibold text-amber">{item.value[locale]}</p>
              <p className="mt-1 text-sm text-white/70">{item.label[locale]}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-paper px-5 py-20 md:px-8">
        <div className="mx-auto grid w-full max-w-[1100px] gap-5 md:grid-cols-2">
          {about.stories.map((story) => (
            <article key={story.title.en} className="rounded-3xl bg-white p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-amber-deep">{story.place[locale]}</p>
              <h3 className="mt-3 text-2xl font-semibold">{story.title[locale]}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{story.body[locale]}</p>
              <p className="mt-4 text-sm font-medium">{story.outcome[locale]}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto w-full max-w-[1100px] px-5 py-20 md:px-8">
        <h2 className="text-3xl font-semibold">{about.teamTitle[locale]}</h2>
        <p className="mt-2 text-muted">{about.teamLead[locale]}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.team.map((person) => (
            <article key={person.name} className="rounded-3xl border border-line p-5">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-amber text-lg font-semibold text-white">
                {person.name.slice(0, 1)}
              </div>
              <h3 className="mt-4 font-semibold">{person.name}</h3>
              <p className="text-sm text-amber-deep">{person.role[locale]}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{person.body[locale]}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function PartnerView({ locale }: { locale: Locale }) {
  return (
    <div className="bg-white">
      <PageBanner
        title={partnerPage.title[locale]}
        lead={partnerPage.lead[locale]}
        image="/images/partners/partner-1.png"
        eyebrow={locale === "zh" ? "合作" : "Partner"}
      />
      <div className="mx-auto w-full max-w-[1100px] px-5 py-8 md:px-8">
        <a
          href="#partner-form"
          className="inline-flex h-12 items-center justify-center rounded-md bg-amber px-6 font-semibold text-white transition hover:bg-amber-deep"
        >
          {partnerPage.cta[locale]}
        </a>
      </div>

      <section className="mx-auto w-full max-w-[1100px] px-5 pb-14 md:px-8">
        <h2 className="text-center text-[28px] font-bold tracking-tight">{partnerPage.pathsTitle[locale]}</h2>
        <span className="mx-auto mt-3 mb-3 block h-[3px] w-9 rounded-full bg-amber" aria-hidden />
        <p className="mx-auto max-w-2xl text-center text-[15px] text-muted">{partnerPage.pathsLead[locale]}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {partnerPage.paths.map((path) => (
            <article key={path.href} className="rounded-[14px] border border-line bg-[#fafafa] p-6">
              <h3 className="text-lg font-bold text-ink">{path.title[locale]}</h3>
              <ul className="mt-4 grid gap-2 text-sm leading-6 text-muted">
                {path.points.map((point) => (
                  <li key={point.en}>· {point[locale]}</li>
                ))}
              </ul>
              <Link href={lp(locale, path.href)} className="mt-5 inline-block text-sm font-semibold text-amber-deep">
                {locale === "zh" ? "查看这一路径" : "See this path"} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="partner-form" className="bg-[#f6f6f6] px-5 py-16 md:px-8">
        <div className="mx-auto grid w-full max-w-[1100px] items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-[28px] font-bold tracking-tight">{partnerPage.formTitle[locale]}</h2>
            <p className="mt-3 text-[15px] leading-7 text-muted">{partnerPage.formLead[locale]}</p>
            <ul className="mt-8 grid gap-4">
              {partnerPage.aside.map((item) => (
                <li key={item.label.en} className="rounded-[12px] border border-line bg-white px-4 py-3">
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                    {item.label[locale]}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-ink">{textOf(item.value, locale)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[14px] border border-line bg-white p-5 shadow-[0_8px_28px_rgba(0,0,0,0.06)] md:p-7">
            <InquiryForm locale={locale} id="partner-enquiry" />
          </div>
        </div>
      </section>
    </div>
  );
}

export function FaqView({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState("0-0");
  return (
    <div>
      <Band locale={locale} title={faqPage.title[locale]} lead={faqPage.lead[locale]} image="/images/banners/banner-4.png" eyebrow="FAQ" />
      <div className="mx-auto w-full max-w-[860px] px-5 py-16 md:px-8">
        {faqPage.groups.map((group, groupIndex) => (
          <section key={group.title.en} className="mb-10">
            <h2 className="text-2xl font-semibold">{group.title[locale]}</h2>
            <div className="mt-4 divide-y divide-line rounded-3xl border border-line">
              {group.items.map((item, itemIndex) => {
                const id = `${groupIndex}-${itemIndex}`;
                const expanded = open === id;
                return (
                  <div key={item.q.en}>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium"
                      aria-expanded={expanded}
                      onClick={() => setOpen(expanded ? "" : id)}
                    >
                      {item.q[locale]}
                      <span className={`text-xl text-amber-deep ${expanded ? "rotate-45" : ""}`}>+</span>
                    </button>
                    {expanded ? <p className="px-5 pb-5 text-sm leading-7 text-muted">{item.a[locale]}</p> : null}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
        <h2 className="text-2xl font-semibold">{faqPage.supportTitle[locale]}</h2>
        <div className="mt-4 grid gap-4">
          {faqPage.support.map((item) => (
            <article key={item.title.en} className="rounded-3xl bg-paper p-5">
              <h3 className="font-semibold">{item.title[locale]}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{item.body[locale]}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-ink p-6 text-white">
          <h2 className="text-2xl font-semibold">{faqPage.still[locale]}</h2>
          <p className="mt-2 text-white/70">{faqPage.stillBody[locale]}</p>
          <Link href={lp(locale, "/help")} className="mt-5 inline-flex h-11 items-center rounded-md bg-amber px-5 font-semibold text-white">
            {locale === "zh" ? "联系团队" : "Contact the team"}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function NewsView({ locale }: { locale: Locale }) {
  return (
    <div>
      <Band
        locale={locale}
        title={locale === "zh" ? "资讯与手记" : "News & Insights"}
        lead={locale === "zh" ? "关于调音、供应，以及下单前如何读一个音阶。" : "Notes on tuning, supply, and how to read a scale before you order."}
        image="/images/banners/banner-15.png"
        eyebrow={locale === "zh" ? "资讯" : "News"}
      />
      <div className="mx-auto grid w-full max-w-[1100px] gap-6 px-5 py-16 md:px-8">
        {newsArticles.map((article) => (
          <Link key={article.slug} href={lp(locale, `/news/${article.slug}`)} className="group grid overflow-hidden rounded-3xl border border-line md:grid-cols-[280px_1fr]">
            <div className="relative min-h-52">
              <Image src={article.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" sizes="280px" />
            </div>
            <div className="p-6">
              <time className="text-xs uppercase tracking-[0.14em] text-muted" dateTime={article.date}>
                {article.date}
              </time>
              <h2 className="mt-2 text-2xl font-semibold">{article.title[locale]}</h2>
              <p className="mt-3 text-muted">{article.excerpt[locale]}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ArticleView({ locale, slug }: { locale: Locale; slug: string }) {
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) return null;
  return (
    <article>
      <PageBanner
        title={article.title[locale]}
        lead={article.excerpt[locale]}
        image={article.image}
        eyebrow={article.date}
      />
      <div className="mx-auto w-full max-w-[760px] px-5 py-14 md:px-8">
        <Link href={lp(locale, "/news")} className="text-sm text-muted hover:text-ink">
          ← {locale === "zh" ? "返回资讯" : "Back to news"}
        </Link>
        <div className="mt-8 grid gap-5 text-[17px] leading-8 text-ink/80">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph.en}>{paragraph[locale]}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

export function HelpView({ locale }: { locale: Locale }) {
  return (
    <div>
      <Band locale={locale} title={helpPage.title[locale]} lead={helpPage.lead[locale]} image="/images/banners/banner-12.png" eyebrow={locale === "zh" ? "帮助" : "Help"} />
      <section className="mx-auto grid w-full max-w-[1100px] gap-8 px-5 py-16 md:px-8 lg:grid-cols-[0.7fr_1.3fr]">
        <ul className="grid gap-3">
          {helpPage.cards.map((card) => (
            <li key={card.label.en} className="rounded-3xl bg-paper p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">{card.label[locale]}</p>
              {card.href ? (
                <a href={card.href} className="mt-1 block font-medium hover:text-amber-deep">
                  {textOf(card.value, locale)}
                </a>
              ) : (
                <p className="mt-1 font-medium">{textOf(card.value, locale)}</p>
              )}
            </li>
          ))}
        </ul>
        <div className="rounded-3xl border border-line p-5 md:p-7">
          <InquiryForm locale={locale} id="help-enquiry" />
        </div>
      </section>
    </div>
  );
}

export function LegalView({ locale, page }: { locale: Locale; page: keyof typeof legalPages }) {
  const copy = legalPages[page];
  const bannerByPage: Record<keyof typeof legalPages, string> = {
    privacy: "/images/banners/banner-19.png",
    terms: "/images/banners/banner-20.png",
    cookies: "/images/banners/banner-21.png",
  };
  return (
    <div>
      <PageBanner
        title={copy.title[locale]}
        lead={copy.updated[locale]}
        image={bannerByPage[page] ?? "/images/banners/banner-19.png"}
        eyebrow={locale === "zh" ? "条款" : "Legal"}
      />
      <article className="mx-auto w-full max-w-[760px] px-5 py-16 md:px-8">
        <div className="grid gap-8">
          {copy.sections.map((section) => (
            <section key={section.title.en}>
              <h2 className="text-xl font-semibold">{section.title[locale]}</h2>
              <p className="mt-2 text-[15px] leading-7 text-muted">{section.body[locale]}</p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

export function ScaleView({ locale }: { locale: Locale }) {
  return (
    <div>
      <Band locale={locale} title={scaleLibrary.title[locale]} lead={scaleLibrary.lead[locale]} image="/images/banners/banner-10.png" eyebrow={locale === "zh" ? "音阶库" : "Scale Library"} />
      <div className="mx-auto grid w-full max-w-[1100px] gap-4 px-5 py-16 sm:grid-cols-2 md:px-8">
        {scaleLibrary.families.map((family) => (
          <article key={family.name} className="rounded-3xl border border-line p-6">
            <h2 className="text-2xl font-semibold">{family.name}</h2>
            <p className="text-sm text-amber-deep">{family.aka[locale]}</p>
            <p className="mt-3 text-sm font-medium">{family.notes[locale]}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{family.feel[locale]}</p>
          </article>
        ))}
      </div>
      <p className="mx-auto w-full max-w-[1100px] px-5 pb-16 text-muted md:px-8">{scaleLibrary.note[locale]}</p>
    </div>
  );
}

export function PartnershipView({ locale, slug }: { locale: Locale; slug: string }) {
  const page = partnerships.find((item) => item.slug === slug);
  if (!page) return null;
  return (
    <div>
      <Band
        locale={locale}
        title={page.title[locale]}
        lead={page.lead[locale]}
        image={page.image}
        eyebrow={locale === "zh" ? "合作路径" : "Partnership"}
      />
      <section className="mx-auto grid w-full max-w-[1100px] gap-10 px-5 py-16 md:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <ul className="grid gap-3">
          {page.points.map((point) => (
            <li key={point.en} className="rounded-2xl bg-paper px-5 py-4 font-medium">
              {point[locale]}
            </li>
          ))}
        </ul>
        <div className="rounded-3xl border border-line p-5 md:p-7">
          <h2 className="text-2xl font-semibold">{locale === "zh" ? "告诉我你的情况" : "Tell us where you are"}</h2>
          <div className="mt-5">
            <InquiryForm locale={locale} id={`path-${slug}`} />
          </div>
        </div>
      </section>
    </div>
  );
}

export function CartView({ locale }: { locale: Locale }) {
  const { lines, setQty, remove, clear } = useCart();
  const rows = lines
    .map((line) => {
      const product = getProduct(line.slug);
      return product ? { line, product } : null;
    })
    .filter((row): row is { line: { slug: string; qty: number }; product: NonNullable<ReturnType<typeof getProduct>> } => Boolean(row));
  const subtotal = rows.reduce((sum, row) => sum + row.product.price * row.line.qty, 0);

  return (
    <div>
      <PageBanner
        title={cartCopy.title[locale]}
        lead={cartCopy.lead[locale]}
        image="/images/banners/banner-16.png"
        eyebrow={locale === "zh" ? "购物车" : "Cart"}
      />
      <div className="mx-auto w-full max-w-[900px] px-5 py-14 md:px-8">
      {rows.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-paper px-6 py-14 text-center">
          <p>{cartCopy.empty[locale]}</p>
          <Link href={lp(locale, "/shop")} className="mt-5 inline-flex h-11 items-center rounded-md bg-amber px-5 font-semibold text-white">
            {cartCopy.browse[locale]}
          </Link>
        </div>
      ) : null}
      {rows.length > 0 ? (
        <div className="mt-8 grid gap-4">
          {rows.map(({ line, product }) => (
            <article key={line.slug} className="grid grid-cols-[88px_1fr] gap-4 rounded-3xl border border-line p-4 sm:grid-cols-[96px_1fr_auto]">
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-paper">
                <Image src={product.image} alt="" fill className="object-cover" sizes="96px" />
              </div>
              <div>
                <Link href={lp(locale, `/shop/${product.slug}`)} className="font-semibold hover:text-amber-deep">
                  {product.name[locale]}
                </Link>
                <p className="text-sm text-muted">{money(product.price, locale)}</p>
                <label className="mt-3 flex items-center gap-2 text-sm">
                  {cartCopy.qty[locale]}
                  <input
                    type="number"
                    min={1}
                    max={99}
                    value={line.qty}
                    onChange={(event) => setQty(line.slug, Math.max(1, Number(event.target.value) || 1))}
                    className="w-16 rounded-lg border border-line px-2 py-1"
                  />
                </label>
              </div>
              <div className="col-span-2 flex items-center justify-between sm:col-span-1 sm:flex-col sm:items-end">
                <p className="font-semibold">{money(product.price * line.qty, locale)}</p>
                <button type="button" onClick={() => remove(line.slug)} className="text-sm text-muted underline">
                  {cartCopy.remove[locale]}
                </button>
              </div>
            </article>
          ))}
          <div className="flex items-center justify-between rounded-3xl bg-ink px-5 py-5 text-white">
            <span>{cartCopy.subtotal[locale]}</span>
            <span className="text-2xl font-semibold text-amber">{money(subtotal, locale)}</span>
          </div>
          <p className="text-sm text-muted">{cartCopy.note[locale]}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={lp(locale, "/partner")} className="inline-flex h-12 items-center rounded-md bg-amber px-5 font-semibold text-white">
              {cartCopy.enquire[locale]}
            </Link>
            <button type="button" onClick={clear} className="h-12 rounded-md border border-line px-5 text-sm">
              {cartCopy.clear[locale]}
            </button>
          </div>
        </div>
      ) : null}
      </div>
    </div>
  );
}

const SESSION_KEY = "hs-session";
const SESSION_EVENT = "hs-session-change";

function readSession() {
  return localStorage.getItem(SESSION_KEY);
}

function subscribeSession(onStoreChange: () => void) {
  window.addEventListener(SESSION_EVENT, onStoreChange);
  return () => window.removeEventListener(SESSION_EVENT, onStoreChange);
}

export function AccountView({ locale }: { locale: Locale }) {
  const raw = useSyncExternalStore(subscribeSession, readSession, () => null);
  const [error, setError] = useState(false);
  let session: { name: string; email: string } | null = null;
  if (raw) {
    try {
      session = JSON.parse(raw) as { name: string; email: string };
    } catch {
      session = null;
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    const name = email.split("@")[0] || "";
    if (!email.includes("@") || password.length < 8) {
      setError(true);
      return;
    }
    localStorage.setItem(SESSION_KEY, JSON.stringify({ name, email }));
    window.dispatchEvent(new Event(SESSION_EVENT));
    setError(false);
  }

  return (
    <div>
      <PageBanner
        title={accountCopy.title[locale]}
        lead={accountCopy.lead[locale]}
        image="/images/banners/banner-18.png"
        eyebrow={locale === "zh" ? "账户" : "Account"}
      />
      <div className="mx-auto w-full max-w-[560px] px-5 py-16 md:px-8">
        {session ? (
          <div className="rounded-3xl bg-paper p-6">
            <p className="text-sm text-muted">{accountCopy.welcome[locale]}</p>
            <p className="mt-2 text-xl font-semibold">{session.name}</p>
            <p className="text-muted">{session.email}</p>
            <button
              type="button"
              className="mt-6 h-11 rounded-md border border-line px-4"
              onClick={() => {
                localStorage.removeItem(SESSION_KEY);
                window.dispatchEvent(new Event(SESSION_EVENT));
              }}
            >
              {accountCopy.signOut[locale]}
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4">
            <label className="grid gap-2 text-sm font-medium">
              {accountCopy.email[locale]}
              <input name="email" type="email" required autoComplete="email" className="rounded-xl border border-line px-4 py-3" />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              {accountCopy.password[locale]}
              <input name="password" type="password" required minLength={8} autoComplete="current-password" className="rounded-xl border border-line px-4 py-3" />
            </label>
            <p className="text-sm text-muted">{accountCopy.hint[locale]}</p>
            {error ? <p className="text-sm text-red-700">{accountCopy.error[locale]}</p> : null}
            <button type="submit" className="h-12 rounded-md bg-amber font-semibold text-white">
              {accountCopy.signIn[locale]}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
