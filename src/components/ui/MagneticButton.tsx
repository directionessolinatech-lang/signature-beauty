"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "gold" | "outline";
  ariaLabel?: string;
  cursorLabel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

/**
 * Bouton magnétique avec attraction douce au curseur et ripple doré.
 */
export function MagneticButton({
  children,
  className,
  onClick,
  href,
  variant = "gold",
  ariaLabel,
  cursorLabel,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const { isTouchDevice, isLiteMode } = usePerformanceTier();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isTouchDevice || isLiteMode || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseClasses = cn(
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.22em] transition-all duration-300 ease-luxury focus-visible:outline-gold-light",
    variant === "gold"
      ? "bg-gold-gradient text-obsidian shadow-[0_10px_35px_-10px_rgba(201,168,76,0.55)] hover:shadow-[0_14px_45px_-8px_rgba(230,199,106,0.75)]"
      : "border border-gold/50 bg-obsidian/40 text-ivory backdrop-blur-sm hover:border-gold-light hover:bg-gold/10",
    disabled && "pointer-events-none opacity-50",
    className
  );

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-luxury group-hover:translate-x-full"
      />
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={baseClasses}
        aria-label={ariaLabel}
        data-cursor={cursorLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={baseClasses}
      aria-label={ariaLabel}
      data-cursor={cursorLabel}
    >
      {inner}
    </button>
  );
}
