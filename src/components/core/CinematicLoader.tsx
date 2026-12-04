"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LUXURY_EASE } from "@/lib/animations";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

const SESSION_KEY = "sb_intro_seen_v1";

/**
 * Séquence d'ouverture cinématique (<= 2.4 s, ignorable, 1 seule fois par session).
 * Ne masque jamais le contenu critique aux lecteurs d'écran ni en mode réduit.
 */
export function CinematicLoader() {
  const { prefersReducedMotion } = usePerformanceTier();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    setVisible(true);

    const start = performance.now();
    const duration = 2000;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Courbe douce de 0 -> 100
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 260);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.75, ease: LUXURY_EASE },
          }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#080808] px-6 text-ivory"
          aria-hidden="true"
        >
          {/* Bouton ignorer discret */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute right-6 top-6 font-display text-[11px] uppercase tracking-[0.28em] text-ash transition-colors hover:text-gold"
          >
            Passer
          </button>

          <div className="flex flex-col items-center gap-6">
            {/* Monogramme dessiné au trait doré */}
            <svg
              viewBox="0 0 80 80"
              fill="none"
              className="h-20 w-20"
            >
              <defs>
                <linearGradient id="loader-gold" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#C9A84C" />
                  <stop offset="50%" stopColor="#E6C76A" />
                  <stop offset="100%" stopColor="#C9A84C" />
                </linearGradient>
              </defs>
              <motion.rect
                x="6"
                y="6"
                width="68"
                height="68"
                rx="2"
                stroke="url(#loader-gold)"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 0.8 }}
                transition={{ duration: 1.0, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M38 26C38 22.8 34.8 20.5 30 20.5C25 20.5 22 23.2 22 26.8C22 31 25.8 32.5 30.5 34.1C35.2 35.7 39 37.6 39 42.5C39 47.2 35 50.5 29.8 50.5C24.5 50.5 21 47.8 20.8 44"
                stroke="url(#loader-gold)"
                strokeWidth="1.7"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.15, ease: LUXURY_EASE, delay: 0.15 }}
              />
              <motion.path
                d="M44 20.5V56M44 20.5H52.5C56.8 20.5 59.5 23 59.5 27C59.5 30.5 57 32.8 53.5 33.4C57.8 34.2 60.5 37 60.5 41.5C60.5 46.5 57.2 50.5 52 50.5H44"
                stroke="url(#loader-gold)"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: LUXURY_EASE, delay: 0.25 }}
              />
            </svg>

            {/* Wordmark avec letter-spacing évolutif */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.18em", y: 8 }}
              animate={{ opacity: 1, letterSpacing: "0.42em", y: 0 }}
              transition={{ duration: 1.1, ease: LUXURY_EASE, delay: 0.35 }}
              className="text-center font-display text-xs font-semibold uppercase text-gold-light sm:text-sm"
            >
              SIGNATURE BEAUTY
            </motion.p>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="font-serif text-sm italic text-ivory/70"
            >
              Dapaong · Togo
            </motion.span>
          </div>

          {/* Compteur fin 0 -> 100 */}
          <div className="absolute bottom-10 flex w-48 flex-col items-center gap-2">
            <div className="h-px w-full overflow-hidden bg-gold/15">
              <div
                className="h-full bg-gold-gradient transition-transform duration-150"
                style={{ transform: `scaleX(${progress / 100})`, transformOrigin: "left" }}
              />
            </div>
            <span className="font-display text-[10px] tracking-[0.35em] text-gold/80">
              {progress.toString().padStart(2, "0")}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
