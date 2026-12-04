/**
 * Constantes d'animation unifiées — mouvement lent, doux et intentionnel.
 */
export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const LUXURY_EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";
export const GSAP_LUXURY_EASE = "power3.out";

export const DURATION = {
  micro: 0.3,
  medium: 0.65,
  scene: 0.95,
  cinematic: 1.35,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.2,
} as const;
