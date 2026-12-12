"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRAND_STORY } from "@/data/site-content";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({
  value,
  prefix = "",
  suffix,
  decimals = 0,
  start,
}: {
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  start: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const duration = 1500;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString("fr-FR");

  return (
    <span className="font-serif text-3xl font-light text-gold-light sm:text-4xl">
      {prefix}
      {start ? formatted : decimals > 0 ? value.toFixed(decimals) : value.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

/**
 * Section À propos / Notre histoire :
 * - Mise en page éditoriale asymétrique
 * - Révélation mot par mot au scroll (scrub)
 * - Image avec clip-path rideau + parallax doux
 * - Compteurs clés + 3 valeurs fondatrices
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const [countersStarted, setCountersStarted] = useState(false);
  const { isLiteMode, prefersReducedMotion } = usePerformanceTier();

  const words = BRAND_STORY.quote.split(" ");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setCountersStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);

    if (isLiteMode || prefersReducedMotion) {
      return () => observer.disconnect();
    }

    const ctx = gsap.context(() => {
      if (quoteRef.current) {
        const spans = quoteRef.current.querySelectorAll(".scrub-word");
        gsap.fromTo(
          spans,
          { opacity: 0.28 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: quoteRef.current,
              start: "top 82%",
              end: "bottom 52%",
              scrub: 0.6,
            },
          }
        );
      }

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { clipPath: "inset(12% 0% 12% 0%)", y: 24 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            y: -16,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top 85%",
              end: "bottom 20%",
              scrub: 0.9,
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [isLiteMode, prefersReducedMotion]);

  return (
    <section
      id="a-propos"
      ref={sectionRef}
      className="relative border-t border-gold/15 bg-obsidian py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Colonne Image Éditoriale */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-gold/45"
              />
              <div
                ref={imageWrapRef}
                className="relative aspect-[4/5] w-full overflow-hidden border border-gold/20 bg-obsidian-surface"
              >
                <Image
                  src="/images/about-salon.png"
                  alt="Intérieur noir et or du salon Signature Beauty à Dapaong"
                  fill
                  quality={100}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent"
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-ash">
                <span className="font-display uppercase tracking-[0.25em] text-gold/80">
                  Dapaong · Savanes
                </span>
                <span>Sur rendez-vous & accueil soigné</span>
              </div>
            </div>
          </div>

          {/* Colonne Texte & Valeurs */}
          <div className="lg:col-span-7">
            <p className="label-editorial text-[11px] text-gold">{BRAND_STORY.eyebrow}</p>
            <h2 className="mt-4 font-serif text-3xl font-light leading-[1.15] text-ivory sm:text-5xl">
              {BRAND_STORY.title}
            </h2>

            {/* Citation de marque révélée mot par mot */}
            <blockquote className="mt-8 border-l border-gold/40 pl-5 sm:pl-7">
              <p
                ref={quoteRef}
                className="font-serif text-xl font-light leading-[1.55] text-ivory sm:text-2xl"
              >
                {words.map((word, i) => (
                  <span key={`${word}-${i}`} className="scrub-word inline-block">
                    {word}&nbsp;
                  </span>
                ))}
              </p>
            </blockquote>

            <p className="mt-6 text-base leading-[1.75] text-ash sm:text-[17px]">
              {BRAND_STORY.secondaryParagraph}
            </p>

            {/* 3 Valeurs */}
            <div className="mt-10 grid gap-6 border-y border-gold/15 py-8 sm:grid-cols-3">
              {BRAND_STORY.values.map((val) => (
                <div key={val.title}>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ash">{val.description}</p>
                </div>
              ))}
            </div>

            {/* Chiffres clés */}
            <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
              {BRAND_STORY.stats.map((stat) => (
                <div key={stat.label}>
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    start={countersStarted}
                  />
                  <p className="mt-1 text-xs uppercase tracking-wider text-ash">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
