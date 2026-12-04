"use client";

import { useEffect, useRef, useState } from "react";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

/**
 * Curseur personnalisé luxe : point doré + anneau fluide en retard (lerp).
 * Affiche un label contextuel via data-cursor="Voir" | "Réserver" | "Glisser".
 * Désactivé automatiquement sur tactile et en mode allégé.
 */
export function CustomCursor() {
  const { isTouchDevice, isLiteMode } = usePerformanceTier();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isTouchDevice || isLiteMode) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl) {
        setLabel(cursorEl.getAttribute("data-cursor") || "");
        setIsHoveringInteractive(true);
      } else {
        setLabel("");
        const interactive = target?.closest("a, button, input, select, textarea, [role='button']");
        setIsHoveringInteractive(Boolean(interactive));
      }
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isTouchDevice, isLiteMode, visible]);

  if (isTouchDevice || isLiteMode) return null;

  const ringSize = label ? 68 : isHoveringInteractive ? 46 : 30;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80]" aria-hidden="true">
      {/* Point doré */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-gold-light transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* Anneau fluide */}
      <div
        ref={ringRef}
        style={{
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
        }}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border border-gold/60 transition-[width,height,margin,opacity,background-color] duration-300 ease-luxury ${
          visible ? "opacity-100" : "opacity-0"
        } ${label ? "bg-obsidian/80 backdrop-blur-sm" : "bg-transparent"}`}
      >
        {label && (
          <span className="font-display text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-light">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
