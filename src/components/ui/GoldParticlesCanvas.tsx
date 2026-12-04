"use client";

import { useEffect, useRef } from "react";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  depth: number;
}

/**
 * Particules de poussière d'or flottantes en Canvas 2D léger, réagissant
 * subtilement à la souris (parallax multi-couches). Désactivé en mode allégé.
 */
export function GoldParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isLiteMode, isTouchDevice } = usePerformanceTier();

  useEffect(() => {
    if (isLiteMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseX = 0;
    let mouseY = 0;
    let rafId = 0;

    const count = width < 768 ? 22 : 46;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.7 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.12 - Math.random() * 0.25,
      alpha: 0.2 + Math.random() * 0.55,
      depth: 0.3 + Math.random() * 0.7,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (isTouchDevice) return;
      mouseX = (e.clientX / width - 0.5) * 24;
      mouseY = (e.clientY / height - 0.5) * 24;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const drawX = p.x + mouseX * p.depth;
        const drawY = p.y + mouseY * p.depth;

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(230, 199, 106, ${p.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [isLiteMode, isTouchDevice]);

  if (isLiteMode) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
