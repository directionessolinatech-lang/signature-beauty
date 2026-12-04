"use client";

import { useEffect, useState } from "react";

export interface PerformanceTier {
  /** Désactive les animations lourdes (particules, parallax complexe, grain) */
  isLiteMode: boolean;
  /** L'utilisateur préfère les animations réduites */
  prefersReducedMotion: boolean;
  /** Appareil tactile (désactive le curseur personnalisé et tilt 3D) */
  isTouchDevice: boolean;
}

/**
 * Détecte les capacités de l'appareil (cible 60 fps même sur Android d'entrée de gamme)
 * et respecte prefers-reduced-motion.
 */
export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>({
    isLiteMode: false,
    prefersReducedMotion: false,
    isTouchDevice: false,
  });

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(pointer: coarse)");

    const evaluate = () => {
      const nav = navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
        deviceMemory?: number;
      };
      const cores = navigator.hardwareConcurrency ?? 4;
      const lowCores = cores <= 2;
      const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2;
      const slowConnection =
        Boolean(nav.connection?.saveData) ||
        nav.connection?.effectiveType === "2g" ||
        nav.connection?.effectiveType === "slow-2g";

      const prefersReducedMotion = reducedQuery.matches;
      const isTouchDevice = touchQuery.matches || "ontouchstart" in window;
      const isLiteMode = prefersReducedMotion || lowCores || lowMemory || slowConnection;

      setTier({
        isLiteMode,
        prefersReducedMotion,
        isTouchDevice,
      });
    };

    evaluate();
    reducedQuery.addEventListener("change", evaluate);
    touchQuery.addEventListener("change", evaluate);

    return () => {
      reducedQuery.removeEventListener("change", evaluate);
      touchQuery.removeEventListener("change", evaluate);
    };
  }, []);

  return tier;
}
