"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MonogramSB } from "@/components/core/MonogramSB";
import { NAV_LINKS, SALON_CONFIG } from "@/data/site-content";
import { LUXURY_EASE } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Header sticky intelligent :
 * - Se masque au scroll vers le bas, réapparaît en remontant.
 * - Devient translucide avec flou + fine bordure dorée progressive.
 * - Menu mobile plein écran animé en cascade.
 */
export function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      if (menuOpen) {
        setHidden(false);
        lastY.current = y;
        return;
      }

      if (y > 140 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 140) {
        setHidden(false);
      }
      lastY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-500 ease-luxury",
          hidden ? "-translate-y-full" : "translate-y-0",
          scrolled
            ? "border-b border-gold/20 bg-obsidian/80 py-3 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-obsidian/85 to-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 sm:px-8">
          {/* Logo SB + Wordmark */}
          <a
            href="#accueil"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3.5 focus-visible:outline-gold-light"
            aria-label="Signature Beauty — Accueil"
          >
            <MonogramSB className="h-8 w-8 shrink-0 transition-transform duration-500 ease-luxury group-hover:scale-105 sm:h-9 sm:w-9" />
            <div className="flex min-w-0 flex-col">
              <span className="truncate font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-ivory sm:text-sm sm:tracking-[0.28em]">
                SIGNATURE BEAUTY
              </span>
              <span className="font-serif text-[11px] italic tracking-wider text-gold/80">
                Dapaong · Togo
              </span>
            </div>
          </a>

          {/* Navigation Desktop */}
          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-gold-underline font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/80 transition-colors hover:text-gold-light"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div className="flex items-center gap-3">
            <a
              href="#reservation"
              data-cursor="Réserver"
              className="hidden rounded-full bg-gold-gradient px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-transform duration-300 hover:scale-[1.03] sm:inline-flex"
            >
              Réserver
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold-light transition-colors hover:border-gold lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile Plein Écran */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[75] flex flex-col justify-between overflow-y-auto bg-[#080808]/98 px-6 pb-8 pt-6 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu mobile"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MonogramSB className="h-9 w-9" />
                <span className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-ivory">
                  SIGNATURE BEAUTY
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Fermer le menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 text-gold-light"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <div key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "100%", opacity: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.05 * idx,
                      ease: LUXURY_EASE,
                    }}
                    className="block font-serif text-3xl font-light text-ivory transition-colors hover:text-gold-light sm:text-4xl"
                  >
                    {link.label}
                  </motion.a>
                </div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.38, ease: LUXURY_EASE }}
                className="pt-4"
              >
                <a
                  href="#reservation"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-gold-gradient px-6 py-4 font-display text-xs font-semibold uppercase tracking-[0.24em] text-obsidian"
                >
                  Réserver un rendez-vous
                </a>
              </motion.div>
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-5 text-xs text-ash">
              <span>{SALON_CONFIG.address}</span>
              <span className="text-gold-light">{SALON_CONFIG.phoneDisplay}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
