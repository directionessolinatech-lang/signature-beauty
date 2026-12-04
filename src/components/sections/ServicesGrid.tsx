"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CORE_SERVICES, type CoreServiceCard } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcons";
import { LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

interface ServicesGridProps {
  onSelectService?: (serviceItemId: string) => void;
}

function ServiceCell({
  service,
  index,
  onSelect,
}: {
  service: CoreServiceCard;
  index: number;
  onSelect: (id: string) => void;
}) {
  const { isTouchDevice, isLiteMode, prefersReducedMotion } = usePerformanceTier();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isTouchDevice || isLiteMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: px, y: py, active: true });

    const ry = ((px - 50) / 50) * 2.5;
    const rx = ((50 - py) / 50) * 2.5;
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(service.defaultItemId)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="Réserver"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.7, delay: index * 0.08, ease: LUXURY_EASE }}
      style={{
        transform:
          !isTouchDevice && !isLiteMode
            ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : undefined,
      }}
      className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden border-b border-r border-gold/20 bg-obsidian p-6 text-left transition-transform duration-300 ease-luxury hover:bg-obsidian-surface sm:min-h-[250px] sm:p-8 lg:p-10"
    >
      {/* Lueur radiale dorée suivant la souris */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(201, 168, 76, 0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex items-start justify-between">
        <ServiceIcon type={service.icon} />
        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.25em] text-gold/55">
          0{index + 1}
        </span>
      </div>

      <div className="relative z-10 mt-6 sm:mt-8">
        <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-all duration-500 ease-luxury group-hover:tracking-[0.28em] group-hover:text-gold-light sm:text-[13px] sm:tracking-[0.3em] sm:group-hover:tracking-[0.34em]">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-[1.7] text-ash sm:text-[15px]">
          {service.description}
        </p>

        <div className="mt-6 flex items-center gap-2 font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-gold opacity-80 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
          <span>Réserver ce soin</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
        </div>
      </div>
    </motion.button>
  );
}

/**
 * Grille Services 3x2 identique à la maquette black & gold :
 * fines lignes dorées 1px, icône or au trait, titre capitales espacées, description grise.
 */
export function ServicesGrid({ onSelectService }: ServicesGridProps) {
  const handleSelect = (itemId: string) => {
    if (onSelectService) {
      onSelectService(itemId);
    }
    const target = document.getElementById("reservation");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="relative border-t border-gold/15 bg-obsidian py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label-editorial text-[11px] text-gold">NOS PRESTATIONS</p>
            <h2 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl md:text-6xl">
              Six signatures de <span className="italic text-gold-light">maîtrise</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.7] text-ash sm:text-base">
            Cliquez sur une prestation pour lancer votre réservation avec le soin présélectionné.
          </p>
        </div>

        {/* Grille 3x2 avec bordure gauche & haut pour fermer proprement les 1px dorés */}
        <motion.div
          initial={{ opacity: 0.92 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 border-l border-t border-gold/20 md:grid-cols-2 lg:grid-cols-3"
        >
          {CORE_SERVICES.map((service, idx) => (
            <ServiceCell
              key={service.id}
              service={service}
              index={idx}
              onSelect={handleSelect}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
