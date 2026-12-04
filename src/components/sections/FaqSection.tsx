"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq-reviews";
import { LUXURY_EASE } from "@/lib/animations";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section id="faq" className="border-t border-gold/15 bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <p className="label-editorial text-[11px] text-gold">QUESTIONS FRÉQUENTES</p>
          <h2 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl">
            Tout savoir avant votre <span className="italic text-gold-light">visite</span>.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-gold/20 border-y border-gold/20">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5 sm:py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-xl font-light text-ivory transition-colors hover:text-gold-light sm:text-2xl">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/35 text-gold-light transition-transform duration-300 ${
                      isOpen ? "rotate-45 border-gold-light bg-gold/10" : "rotate-0"
                    }`}
                  >
                    <Plus className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.38, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 text-sm leading-[1.75] text-ash sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
