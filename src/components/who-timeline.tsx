"use client";

import { useRef } from "react";
import type { Locale } from "@/i18n/config";
import { home } from "@/content/home";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { Icon } from "./icons";

export function WhoTimeline({ locale }: { locale: Locale }) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const progress = root.querySelector<HTMLElement>(".who-progress");
      const items = gsap.utils.toArray<HTMLElement>(".who-item", root);
      const heading = root.querySelector(".who-heading");

      if (prefersReducedMotion()) {
        if (progress) gsap.set(progress, { scaleY: 1 });
        items.forEach((item) => gsap.set(item, { clearProps: "all" }));
        return;
      }

      if (heading) {
        gsap.fromTo(
          heading.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      }

      if (progress) {
        gsap.set(progress, { scaleY: 0, transformOrigin: "top center" });
        gsap.to(progress, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.querySelector(".who-list"),
            start: "top 75%",
            end: "bottom 45%",
            scrub: 0.65,
          },
        });
      }

      items.forEach((item, index) => {
        const marker = item.querySelector<HTMLElement>(".who-marker");
        const glow = item.querySelector<HTMLElement>(".who-glow");
        const ring = item.querySelector<HTMLElement>(".who-ring");
        const icon = item.querySelector<HTMLElement>(".who-icon");
        const content = item.querySelector<HTMLElement>(".who-copy");

        if (marker) gsap.set(marker, { scale: 0.45, opacity: 0 });
        if (glow) gsap.set(glow, { scale: 0.4, opacity: 0 });
        if (ring) gsap.set(ring, { scale: 0.6, opacity: 0 });
        if (icon) gsap.set(icon, { scale: 0.7, opacity: 0 });
        if (content) gsap.set(content, { x: 32, opacity: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 86%",
            toggleActions: "play none none none",
          },
          defaults: { ease: "power3.out" },
        });

        if (marker) {
          tl.to(marker, { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.8)" }, 0);
        }
        if (glow) {
          tl.to(glow, { scale: 1, opacity: 1, duration: 0.5 }, 0.05);
        }
        if (ring) {
          tl.fromTo(
            ring,
            { scale: 0.8, opacity: 0.8 },
            { scale: 1.45, opacity: 0, duration: 0.75, ease: "power2.out" },
            0.1,
          );
        }
        if (icon) {
          tl.to(icon, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.15);
        }
        if (content) {
          tl.to(content, { x: 0, opacity: 1, duration: 0.65 }, 0.14);
        }

        if (index > 0) tl.delay(0.015 * index);
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="mx-auto w-full max-w-[920px] px-5 py-16 md:px-8 md:py-20">
      <div className="who-heading text-center">
        <h2 className="text-[clamp(2rem,3.5vw,2.65rem)] font-bold tracking-tight text-ink">
          {home.whoTitle[locale]}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-7 text-muted">{home.whoLead[locale]}</p>
      </div>

      <ol className="who-list relative mt-10 md:mt-12">
        <div
          aria-hidden
          className="absolute top-5 bottom-5 left-[25px] w-0.5 rounded-full bg-line md:left-[29px]"
        />
        <div
          aria-hidden
          className="who-progress absolute top-5 bottom-5 left-[25px] w-0.5 origin-top scale-y-0 rounded-full bg-amber md:left-[29px]"
        />

        {home.who.map((item) => (
          <li
            key={item.title.en}
            className="who-item relative grid grid-cols-[52px_1fr] gap-3 pb-5 last:pb-0 md:grid-cols-[60px_1fr] md:gap-4 md:pb-6"
          >
            <div className="relative z-10 flex justify-center pt-0.5">
              <div className="who-marker relative grid h-12 w-12 place-items-center md:h-14 md:w-14">
                <span className="who-glow absolute inset-0 rounded-full bg-amber/30" />
                <span className="who-ring absolute inset-0 rounded-full border-2 border-amber/50" />
                <span className="who-icon relative grid h-9 w-9 place-items-center rounded-full bg-amber text-white md:h-10 md:w-10">
                  <Icon name={item.icon} className="h-[18px] w-[18px] md:h-5 md:w-5" />
                </span>
              </div>
            </div>
            <div className="who-copy rounded-2xl bg-paper px-4 py-4 transition duration-300 hover:bg-white md:px-5 md:py-4">
              <h3 className="text-[18px] font-bold tracking-[0.02em] text-ink">{item.title[locale]}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">{item.body[locale]}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
