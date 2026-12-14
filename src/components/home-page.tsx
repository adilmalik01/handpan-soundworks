"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import { home } from "@/content/home";
import { ui } from "@/content/ui";
import { products } from "@/data/products";
import { money } from "@/lib/money";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { HeroCarousel } from "./hero-carousel";
import { Icon } from "./icons";
import { Reveal } from "./reveal";
import { ScrollRotatePan } from "./scroll-rotate-pan";
import { WhoTimeline } from "./who-timeline";

function Count({
  value,
  decimals,
  suffix,
  locale,
}: {
  value: number;
  decimals: number;
  suffix: string;
  locale: Locale;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const format = (current: number) => {
        const shown =
          decimals > 0
            ? current.toFixed(decimals)
            : Math.round(current).toLocaleString(locale === "zh" ? "zh-CN" : "en-US");
        el.textContent = `${shown}${suffix}`;
      };
      format(value);
      if (prefersReducedMotion()) return;
      const state = { current: 0 };
      format(0);
      gsap.to(state, {
        current: value,
        duration: 1.35,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          toggleActions: "play none none none",
        },
        onUpdate: () => format(state.current),
      });
    },
    { scope: ref },
  );
  const shown =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString(locale === "zh" ? "zh-CN" : "en-US");
  return (
    <span ref={ref}>
      {shown}
      {suffix}
    </span>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const scroller = useRef<HTMLDivElement>(null);

  function slide(direction: number) {
    scroller.current?.scrollBy({
      left: direction * Math.min(360, window.innerWidth * 0.8),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  return (
    <div>
      <HeroCarousel locale={locale} />

      <section className="relative z-10 mx-auto -mt-10 w-full max-w-[1040px] px-5 md:px-8">
        <div className="overflow-hidden rounded-[18px] bg-amber shadow-[0_18px_40px_rgba(245,166,35,0.28)]">
          <div className="grid md:grid-cols-3 md:divide-x md:divide-white/30">
            {home.stats.map((item) => (
              <div key={item.label.en} className="flex flex-col items-center justify-center px-5 py-7 text-center text-white md:px-8">
                <p className="text-[34px] font-bold leading-none tracking-tight">
                  <Count value={item.value} decimals={item.decimals} suffix={item.suffix[locale]} locale={locale} />
                </p>
                <p className="mt-2 max-w-[12rem] text-[14px] leading-5 text-white/90">{item.label[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhoTimeline locale={locale} />

      <section className="bg-[#f6f6f6] px-5 py-[72px] md:px-8 md:pb-[84px]">
        <div className="mx-auto w-full max-w-[1100px]">
          <Reveal>
            <h2 className="text-center text-[28px] font-bold tracking-tight text-ink md:text-[31px]">{home.diffTitle[locale]}</h2>
            <p className="mx-auto mt-2.5 max-w-[36rem] text-center text-[14.5px] leading-6 text-[#888]">{home.diffLead[locale]}</p>
          </Reveal>
          <div className="mt-10 grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {home.diff.map((item) => (
              <Reveal key={item.title.en}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-white text-left shadow-[0_6px_22px_rgba(0,0,0,0.07)]">
                  <div className="relative h-[230px] overflow-hidden bg-[#f5f5f5]">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-[18px] pb-5 pt-4">
                    <h3 className="text-[16px] font-bold leading-snug text-ink">{item.title[locale]}</h3>
                    <span className="mt-2 mb-3 block h-[3px] w-[30px] rounded-[1px] bg-amber" aria-hidden />
                    <p className="text-[13.5px] leading-[1.55] text-[#777]">{item.body[locale]}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-[72px] md:px-8 md:pb-20">
        <div className="mx-auto w-full max-w-[1100px]">
          <div className="text-center">
            <h2 className="text-[28px] font-bold tracking-tight text-ink md:text-[31px]">{home.collectionTitle[locale]}</h2>
            <span className="mx-auto mt-3.5 mb-3.5 block h-[3px] w-[38px] rounded-[1px] bg-amber" aria-hidden />
            <p className="mx-auto max-w-[36rem] text-[14.5px] leading-6 text-[#888]">{home.collectionLead[locale]}</p>
          </div>
          <div className="relative mt-10">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden items-center sm:flex">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => slide(-1)}
                className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:border-amber"
              >
                <span className="rotate-180">
                  <Icon name="arrow" />
                </span>
              </button>
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden items-center sm:flex">
              <button
                type="button"
                aria-label="Next"
                onClick={() => slide(1)}
                className="pointer-events-auto grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink shadow-sm transition hover:border-amber"
              >
                <Icon name="arrow" />
              </button>
            </div>
            <div ref={scroller} className="no-scrollbar flex snap-x justify-start gap-6 overflow-x-auto px-1 pb-2 sm:px-12">
              {products.map((item) => (
                <Link
                  key={item.slug}
                  href={lp(locale, `/shop/${item.slug}`)}
                  className="group w-[200px] shrink-0 snap-start text-center"
                >
                  <div className="relative mx-auto h-[180px] w-[180px] overflow-hidden rounded-full bg-[#f5f5f5] shadow-[0_10px_28px_rgba(0,0,0,0.1)]">
                    <Image src={item.image} alt="" fill sizes="180px" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 grid place-items-center bg-ink/0 text-[13px] font-semibold text-white opacity-0 transition group-hover:bg-ink/45 group-hover:opacity-100">
                      {ui.viewDetails[locale]}
                    </span>
                  </div>
                  <h3 className="mt-4 min-h-10 px-1 text-[15px] font-semibold leading-snug text-ink">{item.name[locale]}</h3>
                  <p className="mt-1.5 text-[13.5px] font-medium text-[#888]">{money(item.price, locale)}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f6f6] px-5 py-[72px] md:px-8 md:pb-20">
        <div className="mx-auto w-full max-w-[1100px]">
          <div className="text-center">
            <h2 className="text-[28px] font-bold tracking-tight text-ink md:text-[31px]">{home.withTitle[locale]}</h2>
            <span className="mx-auto mt-3.5 mb-3.5 block h-[3px] w-[38px] rounded-[1px] bg-amber" aria-hidden />
            <p className="mx-auto max-w-[36rem] text-[14.5px] leading-6 text-[#888]">{home.withLead[locale]}</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {home.with.map((item) => (
              <Reveal key={item.href}>
                <Link
                  href={lp(locale, item.href)}
                  className="group flex h-full flex-col rounded-[14px] bg-white p-4 pb-5 shadow-[0_8px_28px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5"
                >
                  <div className="relative h-[210px] overflow-hidden rounded-[10px] bg-[#f5f5f5]">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 480px, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-4 text-[17px] font-bold leading-snug text-ink">{item.title[locale]}</h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#666]">{item.body[locale]}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-24 md:px-8">
        <Image src="/images/map/map-2.png" alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-[#f7f9fb]/90" />
        <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">{home.processTitle[locale]}</h2>
            <p className="mt-4 text-muted">{home.processLead[locale]}</p>
            <ol className="mt-10 grid gap-5">
              {home.process.map((item, index) => (
                <Reveal key={item.title.en}>
                  <li className="flex gap-4">
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amber text-sm font-bold text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{item.title[locale]}</h3>
                      <p className="mt-2 text-[15px] leading-7 text-muted">{item.body[locale]}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="relative min-h-[420px] overflow-hidden rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
            <Image src="/images/life/craft.png" alt={home.processImageAlt[locale]} fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <ScrollRotatePan alt={locale === "zh" ? "手碟" : "Handpan"} />

      <section className="relative overflow-hidden px-5 py-20 md:px-8 md:py-24">
        <Image src="/images/map/map-1.png" alt="" fill sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-black/72" />
        <div className="relative mx-auto w-full max-w-[980px] text-center text-white">
          <h2 className="text-[30px] font-bold leading-tight tracking-tight md:text-[42px]">{home.closeTitle[locale]}</h2>
          <p className="mx-auto mt-5 max-w-[46rem] text-[15px] leading-8 text-white/80 md:text-[16px]">{home.closeBody[locale]}</p>
          <ul className="mx-auto mt-8 grid max-w-[40rem] gap-3 text-left sm:max-w-[34rem]">
            {home.checks.map((item) => (
              <li key={item.en} className="flex items-start gap-3 text-[15px] text-white/90">
                <span className="mt-0.5 shrink-0 text-amber">
                  <Icon name="check" />
                </span>
                <span>{item[locale]}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={lp(locale, "/partner")}
              className="inline-flex h-[52px] items-center justify-center rounded-md bg-amber px-7 text-[15px] font-semibold text-white transition hover:bg-amber-deep"
            >
              {home.closePrimary[locale]}
            </Link>
            <Link
              href={lp(locale, "/help")}
              className="inline-flex h-[52px] items-center justify-center rounded-md border border-white/35 bg-white/10 px-7 text-[15px] font-semibold text-white transition hover:border-white/60 hover:bg-white/15"
            >
              {home.closeSecondary[locale]}
            </Link>
          </div>
          <div className="mt-14 grid gap-4 text-left md:grid-cols-3">
            {home.notes.map((item) => (
              <article key={item.title.en} className="rounded-lg border border-white/25 bg-white/[0.04] p-6">
                <h3 className="text-[17px] font-semibold text-white">{item.title[locale]}</h3>
                <p className="mt-3 text-[14px] leading-7 text-white/70">{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
