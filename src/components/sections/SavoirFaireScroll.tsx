"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SAVOIR_FAIRE_STEPS } from "@/data/site-content";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

gsap.registerPlugin(ScrollTrigger);

/**
 * Section immersive « Notre savoir-faire » :
 * - Sur desktop standard : défilement horizontal épinglé (GSAP ScrollTrigger pin)
 * - Sur mobile ou mode allégé : grille élégante 2 colonnes / empilée sans blocage
 */
export function SavoirFaireScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { isLiteMode, prefersReducedMotion } = usePerformanceTier();

  useEffect(() => {
    if (isLiteMode || prefersReducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [isLiteMode, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-gold/15 bg-obsidian py-24 lg:py-28"
    >
      <div className="mx-auto mb-12 max-w-7xl px-5 sm:px-8">
        <p className="label-editorial text-[11px] text-gold">NOTRE SAVOIR-FAIRE</p>
        <h2 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl">
          Chaque visite suit un <span className="italic text-gold-light">rituel précis</span>.
        </h2>
      </div>

      {/* Track horizontal sur desktop, empilé/grille sur mobile */}
      <div
        ref={trackRef}
        className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:flex lg:max-w-none lg:gap-8 lg:px-12"
      >
        {SAVOIR_FAIRE_STEPS.map((item) => (
          <article
            key={item.step}
            className="group relative flex flex-col overflow-hidden border border-gold/20 bg-obsidian-surface lg:w-[34vw] lg:min-w-[380px] lg:max-w-[540px] lg:shrink-0"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={item.image}
                alt={`${item.label} — ${item.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-obsidian-surface via-obsidian-surface/20 to-transparent"
              />
              <span className="absolute left-5 top-5 border border-gold/40 bg-obsidian/80 px-3 py-1 font-display text-[10px] font-semibold tracking-[0.28em] text-gold-light backdrop-blur-sm">
                {item.step} · {item.label}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <h3 className="font-serif text-2xl font-light text-ivory sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-ash sm:text-[15px]">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 h-px w-12 bg-gold/40 transition-all duration-500 group-hover:w-24 group-hover:bg-gold-light" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
