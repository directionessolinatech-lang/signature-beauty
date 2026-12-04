"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { REVIEWS } from "@/data/faq-reviews";
import { SALON_CONFIG } from "@/data/site-content";
import { LUXURY_EASE } from "@/lib/animations";

/**
 * Carrousel d'avis clients avec navigation fluide (boutons + swipe/drag).
 */
export function ReviewsSection() {
  const [index, setIndex] = useState(0);
  const current = REVIEWS[index];

  const prev = () => setIndex((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setIndex((i) => (i + 1) % REVIEWS.length);

  return (
    <section id="avis" className="border-t border-gold/15 bg-obsidian-surface py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="label-editorial text-[11px] text-gold">AVIS CLIENTS</p>
        <div className="mt-4 flex items-center justify-center gap-2 text-gold-light">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-gold-light text-gold-light" />
          ))}
          <span className="ml-2 text-sm text-ivory/80">
            {SALON_CONFIG.rating.score}/5 sur {SALON_CONFIG.rating.count} retours
          </span>
        </div>

        <div className="relative mt-12 min-h-[220px] sm:min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) next();
                if (info.offset.x > 50) prev();
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              className="cursor-grab touch-pan-y active:cursor-grabbing"
            >
              <p className="font-serif text-xl font-light italic leading-[1.45] text-ivory sm:text-3xl md:text-4xl">
                « {current.quote} »
              </p>
              <footer className="mt-8 flex flex-col items-center gap-1">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-gold-light">
                  {current.author}
                </span>
                <span className="text-xs text-ash">
                  {current.service} · {current.source}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Contrôles */}
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={prev}
            aria-label="Avis précédent"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold-light transition-colors hover:border-gold-light hover:bg-gold/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2">
            {REVIEWS.map((r, i) => (
              <button
                key={r.id}
                type="button"
                aria-label={`Afficher l'avis ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-gold-light" : "w-2 bg-gold/30"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Avis suivant"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 text-gold-light transition-colors hover:border-gold-light hover:bg-gold/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
