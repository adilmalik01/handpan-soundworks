"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { lp } from "@/i18n/config";
import { home } from "@/content/home";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

const SLIDES = [
  { src: "/images/life/workshop.png", position: "object-center" },
  { src: "/images/life/tuning.png", position: "object-center" },
  { src: "/images/life/craft.png", position: "object-[center_40%]" },
  { src: "/images/life/performance.png", position: "object-center" },
  { src: "/images/life/bronze.png", position: "object-center" },
  { src: "/images/banners/banner-9.png", position: "object-center" },
] as const;

const HOLD_MS = 4800;
const FADE = 1.1;

export function HeroCarousel({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);
  const slidesRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeRef = useRef(0);
  const busyRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const goTo = useCallback(
    (next: number) => {
      const root = slidesRef.current;
      const current = activeRef.current;
      if (!root || busyRef.current || next === current) return;

      const layers = gsap.utils.toArray<HTMLElement>(".hero-slide", root);
      const outgoing = layers[current];
      const incoming = layers[next];
      if (!outgoing || !incoming) return;

      busyRef.current = true;
      clearTimer();

      if (prefersReducedMotion()) {
        layers.forEach((layer, index) => {
          gsap.set(layer, { opacity: index === next ? 1 : 0, zIndex: index === next ? 2 : 1 });
        });
        activeRef.current = next;
        setActive(next);
        busyRef.current = false;
        return;
      }

      gsap.killTweensOf(layers);
      gsap.set(incoming, { opacity: 0, zIndex: 3 });
      gsap.set(outgoing, { zIndex: 2 });

      gsap
        .timeline({
          defaults: { ease: "power2.inOut" },
          onComplete: () => {
            layers.forEach((layer, index) => {
              if (index !== next) gsap.set(layer, { opacity: 0, zIndex: 1 });
            });
            gsap.set(incoming, { opacity: 1, zIndex: 2 });
            activeRef.current = next;
            setActive(next);
            busyRef.current = false;
          },
        })
        .to(incoming, { opacity: 1, duration: FADE }, 0)
        .to(outgoing, { opacity: 0, duration: FADE }, 0.08);
    },
    [clearTimer],
  );

  const scheduleNext = useCallback(() => {
    clearTimer();
    if (paused || prefersReducedMotion()) return;
    timerRef.current = window.setTimeout(() => {
      goTo((activeRef.current + 1) % SLIDES.length);
    }, HOLD_MS);
  }, [clearTimer, goTo, paused]);

  useGSAP(
    () => {
      if (!sectionRef.current || prefersReducedMotion()) return;
      gsap.from(".hero-copy > *", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.05,
      });
    },
    { scope: sectionRef },
  );

  useEffect(() => {
    if (busyRef.current) return;
    scheduleNext();
    return clearTimer;
  }, [active, paused, scheduleNext, clearTimer]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[640px] overflow-hidden bg-ink text-white lg:min-h-[760px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={home.heroTitle[locale]}
    >
      <div ref={slidesRef} className="absolute inset-0">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            className={`hero-slide absolute inset-0 will-change-[opacity] ${
              index === 0 ? "opacity-100" : "opacity-0"
            }`}
            style={{ zIndex: index === 0 ? 2 : 1 }}
            aria-hidden={index !== active}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              quality={70}
              sizes="100vw"
              className={`object-cover ${slide.position}`}
            />
          </div>
        ))}
        <div className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-r from-black/10 via-black/45 to-black/82" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-44 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <div className="hero-copy relative z-10 mx-auto flex min-h-[640px] w-full max-w-[1360px] items-center px-5 py-24 md:px-8 lg:min-h-[760px] lg:justify-end lg:py-28">
        <div className="mb-10 w-full max-w-[34rem] text-left md:mb-6 lg:mb-8">
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-amber">
            <span className="h-px w-8 bg-amber" aria-hidden />
            {home.heroEyebrow[locale]}
          </p>
          <h1 className="mt-4 whitespace-pre-line text-[clamp(2.25rem,4.2vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            {home.heroTitle[locale]}
          </h1>
          <p className="mt-4 max-w-[28rem] text-[15px] leading-7 text-white/80 md:text-base md:leading-8">
            {home.heroBody[locale]}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={lp(locale, "/partner")}
              className="inline-flex h-[50px] min-w-[11rem] items-center justify-center rounded-lg bg-amber px-6 text-[15px] font-semibold text-white transition hover:bg-amber-deep"
            >
              {home.ctaTalk[locale]}
            </Link>
            <Link
              href={lp(locale, "/about")}
              className="inline-flex h-[50px] min-w-[9rem] items-center justify-center rounded-lg border border-white/45 px-6 text-[15px] font-semibold text-white transition hover:border-amber hover:bg-white/10"
            >
              {home.ctaMore[locale]}
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {SLIDES.map((slide, index) => {
              const selected = index === active;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Slide ${index + 1}`}
                  onClick={() => goTo(index)}
                  className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                    selected ? "w-10 bg-white/25" : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                >
                  {selected ? (
                    <span
                      key={`${active}-${paused ? "pause" : "play"}`}
                      className={`absolute inset-y-0 left-0 rounded-full bg-amber ${
                        paused ? "w-full scale-x-100" : "hero-progress-fill"
                      }`}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
