"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GoldParticlesCanvas } from "@/components/ui/GoldParticlesCanvas";
import { SALON_CONFIG } from "@/data/site-content";
import { GSAP_LUXURY_EASE, LUXURY_EASE } from "@/lib/animations";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero plein écran cinématique :
 * - Image avec lent zoom Ken Burns + overlay dégradé noir
 * - Particules d'or interactives
 * - Titre éditorial massif révélé ligne par ligne (jamais caché si JS lent)
 * - Réduction douce (scale 0.94 + arrondi) au scroll vers le bas
 */
export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const { isLiteMode, prefersReducedMotion } = usePerformanceTier();

  useEffect(() => {
    if (isLiteMode || prefersReducedMotion || !containerRef.current || !frameRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(frameRef.current, {
        scale: 0.94,
        borderRadius: "28px",
        ease: GSAP_LUXURY_EASE,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.0 },
          {
            scale: 1.12,
            duration: 18,
            ease: "none",
            repeat: -1,
            yoyo: true,
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isLiteMode, prefersReducedMotion]);

  return (
    <section
      id="accueil"
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-obsidian"
    >
      <div
        ref={frameRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-obsidian pt-20 sm:pt-24"
      >
        {/* Arrière-plan photographique + overlay lisible */}
        <div ref={bgRef} className="absolute inset-0 z-0 will-change-transform">
          <Image
            src="/images/hero-salon.jpg"
            alt="Intérieur sombre et doré du salon Signature Beauty à Dapaong"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-obsidian/85 via-obsidian/55 to-obsidian"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(201,168,76,0.14),transparent_62%)]"
          />
        </div>

        {/* Poussière d'or */}
        <GoldParticlesCanvas />

        {/* Contenu principal */}
        <div className="relative z-20 mx-auto my-auto flex w-full max-w-6xl flex-col items-center px-4 py-8 text-center sm:px-8 sm:py-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="mb-5 inline-flex max-w-full items-center gap-2.5 rounded-full border border-gold/25 bg-obsidian/70 px-3.5 py-1.5 backdrop-blur-md sm:mb-6 sm:gap-3 sm:px-4"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-light" />
            <span className="font-display text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light sm:text-[11px] sm:tracking-[0.32em]">
              Salon de Coiffure & Esthétique · Dapaong
            </span>
          </motion.div>

          <h1 className="max-w-5xl font-serif text-[clamp(2.25rem,8.5vw,6.25rem)] font-light leading-[1.04] tracking-tight text-ivory">
            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReducedMotion ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.95, delay: 0.1, ease: LUXURY_EASE }}
                className="block"
              >
                L&apos;élégance,
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReducedMotion ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.95, delay: 0.22, ease: LUXURY_EASE }}
                className="block"
              >
                <span className="text-gold-shimmer italic">signée</span> à Dapaong.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: LUXURY_EASE }}
            className="mt-6 max-w-2xl text-base leading-[1.7] text-ivory/80 sm:text-lg"
          >
            Coiffure homme, femme, enfant, manucure, pédicure et soin du visage.
            Un espace propre, calme et exigeant où chaque geste est soigné du début à la fin.
          </motion.p>

          {/* CTA magnétiques */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.48, ease: LUXURY_EASE }}
            className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
          >
            <MagneticButton
              href="#reservation"
              variant="gold"
              cursorLabel="Réserver"
              className="w-full sm:w-auto"
            >
              <span>Réserver maintenant</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton
              href="#services"
              variant="outline"
              cursorLabel="Explorer"
              className="w-full sm:w-auto"
            >
              <span>Découvrir nos services</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Bandeau de réassurance + Indicateur de scroll */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 border-t border-gold/15 px-5 py-5 sm:flex-row sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ivory/85 sm:justify-start sm:text-[13px]">
            <span className="inline-flex items-center gap-1.5 text-gold-light">
              <Star className="h-3.5 w-3.5 fill-gold-light text-gold-light" />
              <strong className="font-semibold">{SALON_CONFIG.rating.score}/5</strong>
              <span className="text-ash">({SALON_CONFIG.rating.count} avis)</span>
            </span>
            <span className="hidden h-3 w-px bg-gold/25 sm:inline-block" />
            <span>Hygiène irréprochable</span>
            <span className="hidden h-3 w-px bg-gold/25 sm:inline-block" />
            <span>Sur rendez-vous</span>
            <span className="hidden h-3 w-px bg-gold/25 sm:inline-block" />
            <span className="text-gold-light/90">Hommes · Femmes · Enfants</span>
          </div>

          <a
            href="#a-propos"
            aria-label="Défiler vers la section À propos"
            className="hidden items-center gap-3 text-[10px] font-display uppercase tracking-[0.28em] text-ash transition-colors hover:text-gold-light md:inline-flex"
          >
            <span>Défiler</span>
            <span className="relative h-8 w-[1px] overflow-hidden bg-gold/20">
              <span className="absolute inset-0 bg-gold-light animate-scrollLine" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
