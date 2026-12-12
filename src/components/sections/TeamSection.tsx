"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/data/site-content";
import { LUXURY_EASE, VIEWPORT_ONCE } from "@/lib/animations";
import { usePerformanceTier } from "@/hooks/usePerformanceTier";

interface TeamSectionProps {
  onSelectStaff?: (staffId: string) => void;
}

export function TeamSection({ onSelectStaff }: TeamSectionProps) {
  const { prefersReducedMotion } = usePerformanceTier();

  const handleBookWith = (staffId: string) => {
    onSelectStaff?.(staffId);
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="border-t border-gold/15 bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label-editorial text-[11px] text-gold">L&apos;ÉQUIPE</p>
            <h2 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl">
              Des mains expertes, une <span className="italic text-gold-light">écoute sincère</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.7] text-ash">
            Choisissez votre spécialiste ou laissez-nous vous attribuer le premier créneau libre.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: LUXURY_EASE }}
              className="group relative flex w-full flex-col overflow-hidden border border-gold/20 bg-obsidian-surface sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    quality={100}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover ${member.imagePosition ?? "object-top"} transition-all duration-700 ease-luxury group-hover:scale-105 md:grayscale md:group-hover:grayscale-0`}
                  />
                ) : (
                  <div
                    aria-label={`${member.name} — ${member.role}`}
                    className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_42%,rgba(201,168,76,0.18),#0D0C0A_72%)]"
                  >
                    <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-gold/35 bg-obsidian/70 shadow-[0_0_50px_rgba(201,168,76,0.12)] transition-transform duration-700 ease-luxury group-hover:scale-105 sm:h-44 sm:w-44">
                      <span
                        aria-hidden="true"
                        className="absolute inset-2 rounded-full border border-dashed border-gold/25"
                      />
                      <span
                        role="img"
                        aria-hidden="true"
                        className="select-none text-7xl transition-transform duration-500 group-hover:scale-110 sm:text-8xl"
                      >
                        {member.avatarEmoji ?? "✨"}
                      </span>
                    </div>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian-surface via-obsidian-surface/20 to-transparent"
                />
                <span className="absolute left-4 top-4 border border-gold/35 bg-obsidian/80 px-3 py-1 font-display text-[10px] uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
                  {member.experience}
                </span>
              </div>

              <div className="p-6">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
                  {member.role}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-light text-ivory sm:text-3xl">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ash">{member.specialty}</p>

                {member.bookable !== false && (
                  <button
                    type="button"
                    onClick={() => handleBookWith(member.id)}
                    data-cursor="Réserver"
                    className="mt-6 inline-flex items-center gap-2 text-left font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <span>{member.bookingLabel ?? `Réserver avec ${member.name.split(" ")[0]}`}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
