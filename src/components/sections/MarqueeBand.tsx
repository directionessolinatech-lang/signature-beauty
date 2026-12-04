"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  { text: "HOMMES", solid: true },
  { text: "FEMMES", solid: false },
  { text: "ENFANTS", solid: true },
  { text: "COIFFURE", solid: false },
  { text: "MANUCURE", solid: true },
  { text: "PÉDICURE", solid: false },
  { text: "SOIN DU VISAGE", solid: true },
];

/**
 * Bandeau défilant infini (Marquee) avec alternance plein / contour or.
 */
export function MarqueeBand() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { isLiteMode, prefersReducedMotion } = usePerformanceTier();

  useEffect(() => {
    if (isLiteMode || prefersReducedMotion || !trackRef.current) return;

    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 28,
      ease: "none",
    });

    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        const velocity = Math.min(2.8, Math.max(0.7, 1 + Math.abs(self.getVelocity()) / 900));
        gsap.to(tween, { timeScale: velocity, duration: 0.4, overwrite: true });
      },
    });

    return () => {
      st.kill();
      tween.kill();
    };
  }, [isLiteMode, prefersReducedMotion]);

  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {ITEMS.map((item, idx) => (
        <span key={`${item.text}-${idx}`} className="flex items-center gap-10">
          <span
            className={
              item.solid
                ? "font-display text-xl font-semibold uppercase tracking-[0.28em] text-gold-light sm:text-2xl"
                : "font-display text-xl font-semibold uppercase tracking-[0.28em] text-transparent sm:text-2xl"
            }
            style={
              item.solid
                ? undefined
                : { WebkitTextStroke: "1px rgba(201, 168, 76, 0.55)" }
            }
          >
            {item.text}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-gold/50" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-gold/15 bg-obsidian-surface py-6"
    >
      <div
        ref={trackRef}
        className={`flex w-max ${isLiteMode ? "animate-none overflow-x-auto" : ""}`}
      >
        {row}
        {row}
      </div>
    </div>
  );
}
