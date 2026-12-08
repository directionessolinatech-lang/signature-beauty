"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  title: string;
  subtitle: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
}

/**
 * Slider comparatif Avant / Après fluide au doigt, à la souris et au clavier.
 */
export function BeforeAfterSlider({
  title,
  subtitle,
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(96, Math.max(4, ratio)));
  };

  return (
    <div className="mt-16 grid items-center gap-8 border border-gold/20 bg-obsidian-surface p-5 sm:p-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <p className="label-editorial text-[10px] text-gold">AVANT / APRÈS</p>
        <h3 className="mt-3 font-serif text-3xl font-light text-ivory">{title}</h3>
        <p className="mt-3 text-sm leading-[1.7] text-ash">{subtitle}</p>
        <div className="mt-6 flex items-center gap-4 text-xs text-ivory/75">
          <span className="border border-gold/25 px-3 py-1">{beforeLabel}</span>
          <span className="text-gold">→</span>
          <span className="border border-gold/50 bg-gold/10 px-3 py-1 text-gold-light">
            {afterLabel}
          </span>
        </div>
      </div>

      <div className="lg:col-span-8">
        <div
          ref={containerRef}
          data-cursor="Glisser"
          role="slider"
          tabIndex={0}
          aria-label="Comparateur avant et après soin"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(percent)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPercent((p) => Math.max(4, p - 4));
            if (e.key === "ArrowRight") setPercent((p) => Math.min(96, p + 4));
          }}
          onPointerDown={(e) => {
            setDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className="relative aspect-[3/4] max-h-[620px] w-full cursor-ew-resize select-none overflow-hidden border border-gold/25 touch-pan-y sm:mx-auto sm:max-w-[520px]"
        >
          {/* Image Après (fond complet) */}
          <Image
            src={afterImage}
            alt={afterLabel}
            fill
            quality={100}
            sizes="(max-width: 1024px) 100vw, 520px"
            className="pointer-events-none object-cover object-[50%_18%]"
          />
          <span className="pointer-events-none absolute bottom-3 right-3 bg-obsidian/80 px-2.5 py-1 font-display text-[9px] uppercase tracking-[0.18em] text-gold-light backdrop-blur-sm sm:bottom-4 sm:right-4 sm:px-3 sm:text-[10px] sm:tracking-[0.22em]">
            {afterLabel}
          </span>

          {/* Image Avant (masquée par clipPath) */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          >
            <Image
              src={beforeImage}
              alt={beforeLabel}
              fill
              quality={100}
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover object-[50%_18%]"
            />
            <span className="absolute bottom-3 left-3 bg-obsidian/80 px-2.5 py-1 font-display text-[9px] uppercase tracking-[0.18em] text-ivory backdrop-blur-sm sm:bottom-4 sm:left-4 sm:px-3 sm:text-[10px] sm:tracking-[0.22em]">
              {beforeLabel}
            </span>
          </div>

          {/* Ligne + Poignée dorée */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 top-0 w-px bg-gold-light shadow-[0_0_16px_rgba(230,199,106,0.85)]"
            style={{ left: `${percent}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold-light bg-obsidian/90 text-gold-light shadow-xl backdrop-blur-md">
              <MoveHorizontal className="h-4 w-4" strokeWidth={1.6} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
