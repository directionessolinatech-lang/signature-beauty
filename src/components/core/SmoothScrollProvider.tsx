"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scroll inertiel Lenis synchronisé avec GSAP ScrollTrigger.
 * Désactivé automatiquement si prefers-reduced-motion ou appareil très modeste.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { isLiteMode, prefersReducedMotion } = usePerformanceTier();

  useEffect(() => {
    if (prefersReducedMotion || isLiteMode) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [isLiteMode, prefersReducedMotion]);

  return <>{children}</>;
}
