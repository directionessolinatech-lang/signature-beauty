"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Plus, X } from "lucide-react";
import {
  BEFORE_AFTER_COMPARISON,
  GALLERY_ITEMS,
  SALON_CONFIG,
  type GalleryItem,
} from "@/data/site-content";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

const CATEGORIES = [
  "Tout",
  "Coiffure Homme",
  "Coiffure Femme",
  "Manucure & Pédicure",
  "Soin du Visage",
] as const;

export function GallerySection() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("Tout");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const { prefersReducedMotion } = usePerformanceTier();

  const items =
    filter === "Tout"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <section id="galerie" className="border-t border-gold/15 bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label-editorial text-[11px] text-gold">GALERIE & RÉALISATIONS</p>
            <h2 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl">
              L&apos;exigence en <span className="italic text-gold-light">images</span>.
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={SALON_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light hover:underline"
            >
              Instagram <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <span className="text-gold/30">·</span>
            <a
              href={SALON_CONFIG.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/80 hover:text-gold-light"
            >
              TikTok <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Filtres */}
        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full border px-4 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.2em] transition-all ${
                  active
                    ? "border-gold-light bg-gold-gradient text-obsidian"
                    : "border-gold/25 text-ivory/75 hover:border-gold/60 hover:text-gold-light"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grille Masonry-style */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => {
            const ratioClass =
              item.aspect === "tall"
                ? "aspect-[3/4]"
                : item.aspect === "square"
                  ? "aspect-square"
                  : "aspect-[4/5]";

            return (
              <motion.button
                key={item.id}
                type="button"
                layoutId={`gallery-${item.id}`}
                onClick={() => setSelected(item)}
                data-cursor="Voir"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: LUXURY_EASE }}
                className="group relative block w-full break-inside-avoid overflow-hidden border border-gold/20 bg-obsidian-surface text-left"
              >
                <div className={`relative w-full overflow-hidden ${ratioClass}`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-obsidian/70 text-gold-light opacity-0 transition-all duration-300 group-hover:opacity-100"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                      {item.category}
                    </p>
                    <p className="mt-1 font-serif text-xl text-ivory">{item.title}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Slider Avant / Après */}
        <BeforeAfterSlider {...BEFORE_AFTER_COMPARISON} />
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-obsidian/92 p-5 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Fermer l'aperçu"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold-light hover:bg-gold/10"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              layoutId={`gallery-${selected.id}`}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto border border-gold/30 bg-obsidian-surface"
            >
              <div className="relative aspect-[4/3] max-h-[60svh] w-full sm:aspect-[4/5] sm:max-h-[72vh]">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(max-width: 768px) 95vw, 680px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-start justify-between gap-4 border-t border-gold/20 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-display text-[10px] uppercase tracking-[0.24em] text-gold">
                    {selected.category}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-ivory">{selected.title}</p>
                </div>
                <a
                  href="#reservation"
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-gold-gradient px-5 py-2.5 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian"
                >
                  Réserver ce style
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
