"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import {
  PRICING_CATEGORIES,
  SERVICE_ITEMS,
  type PricingCategory,
} from "@/data/services";
import { LUXURY_EASE } from "@/lib/animations";
import { formatDuration, formatFCFA } from "@/lib/utils";

interface PricingSectionProps {
  onSelectService?: (serviceItemId: string) => void;
}

/**
 * Tarifs par catégorie avec onglets à indicateur doré coulissant (layoutId Framer Motion).
 */
export function PricingSection({ onSelectService }: PricingSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PricingCategory>("Homme");

  const items = SERVICE_ITEMS.filter((item) => item.category === activeCategory);

  const handleBook = (id: string) => {
    onSelectService?.(id);
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="tarifs" className="border-t border-gold/15 bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label-editorial text-[11px] text-gold">CARTE DES SOINS</p>
            <h2 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl">
              Tarifs transparents en <span className="italic text-gold-light">FCFA</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.7] text-ash">
            Réservation gratuite en ligne, règlement sur place en espèces ou Mobile Money.
          </p>
        </div>

        {/* Onglets avec indicateur coulissant */}
        <div
          role="tablist"
          aria-label="Catégories de tarifs"
          className="mt-12 flex flex-wrap gap-2 border-b border-gold/15 pb-4"
        >
          {PRICING_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-3.5 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.22em] ${
                  active ? "text-obsidian" : "text-ivory/75 hover:text-gold-light"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pricing-tab-pill"
                    transition={{ duration: 0.45, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full bg-gold-gradient"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Liste des lignes tarifaires */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="mt-8 divide-y divide-gold/15 border-b border-gold/15"
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: LUXURY_EASE }}
                className="group flex flex-col justify-between gap-5 py-6 sm:flex-row sm:items-center"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-2xl font-light text-ivory transition-colors group-hover:text-gold-light">
                      {item.name}
                    </h3>
                    {item.popular && (
                      <span className="border border-gold/40 px-2.5 py-0.5 font-display text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                        Signature
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 max-w-xl text-sm text-ash">{item.description}</p>
                </div>

                {/* Ligne pointillée + Prix + Durée + CTA */}
                <div className="flex flex-wrap items-center justify-between gap-5 sm:justify-end">
                  <span
                    aria-hidden="true"
                    className="hidden h-px w-20 border-b border-dotted border-gold/30 lg:block"
                  />
                  <div className="text-left sm:text-right">
                    <p className="font-serif text-xl font-normal text-gold-light sm:text-2xl">
                      {formatFCFA(item.priceFcfa)}
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-ash">
                      <Clock className="h-3 w-3 text-gold/70" />
                      {formatDuration(item.durationMin)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBook(item.id)}
                    data-cursor="Réserver"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/35 px-4 py-2 font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory transition-all duration-300 hover:border-gold-light hover:bg-gold-gradient hover:text-obsidian"
                  >
                    <span>Réserver</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
