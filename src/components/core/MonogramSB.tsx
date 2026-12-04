"use client";

import { cn } from "@/lib/utils";

interface MonogramSBProps {
  className?: string;
  animated?: boolean;
}

/**
 * Monogramme vectoriel SB — traits dorés fins (stroke 1.5px).
 */
export function MonogramSB({ className, animated = false }: MonogramSBProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-10", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sb-gold-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C9A84C" />
          <stop offset="50%" stopColor="#E6C76A" />
          <stop offset="100%" stopColor="#9E7E2E" />
        </linearGradient>
      </defs>
      {/* Cadre octogonal subtil */}
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="2"
        stroke="url(#sb-gold-grad)"
        strokeWidth="1.25"
        strokeOpacity="0.65"
        className={animated ? "sb-draw-frame" : undefined}
      />
      {/* Lettre S stylisée */}
      <path
        d="M31 21.5C31 18.8 28.4 17 24.5 17C20.5 17 18 19.2 18 22.2C18 25.5 21 26.8 24.8 28.1C28.8 29.4 32 31 32 35C32 38.9 28.8 41.5 24.4 41.5C20 41.5 17.2 39.2 17 36"
        stroke="url(#sb-gold-grad)"
        strokeWidth="1.6"
        strokeLinecap="round"
        className={animated ? "sb-draw-letter" : undefined}
      />
      {/* Lettre B entrelacée */}
      <path
        d="M35 17V47M35 17H42.5C45.8 17 48 19.1 48 22.3C48 25.2 46 27.1 43 27.6C46.5 28.2 49 30.6 49 34.4C49 38.4 46.2 41.5 42 41.5H35"
        stroke="url(#sb-gold-grad)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "sb-draw-letter" : undefined}
      />
    </svg>
  );
}
