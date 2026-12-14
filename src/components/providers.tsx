"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { CartProvider } from "./cart-context";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    // Anchor so ScrollTrigger refresh never starts on a disposable "once" trigger.
    const anchor = ScrollTrigger.create({ start: 0, end: 1 });

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      anchor.kill();
    };
  }, []);

  return <CartProvider>{children}</CartProvider>;
}
