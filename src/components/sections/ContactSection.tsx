import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { SALON_CONFIG } from "@/data/site-content";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-gold/15 bg-obsidian-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Informations & Horaires */}
          <div className="lg:col-span-5">
            <p className="label-editorial text-[11px] text-gold">CONTACT & ACCÈS</p>
            <h2 className="mt-4 font-serif text-4xl font-light text-ivory sm:text-5xl">
              Nous trouver à <span className="italic text-gold-light">Dapaong</span>.
            </h2>

            <div className="mt-10 space-y-7 text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                    Adresse
                  </p>
                  <p className="mt-1 text-base text-ivory">{SALON_CONFIG.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div className="w-full">
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                    Horaires d&apos;ouverture
                  </p>
                  <ul className="mt-2 space-y-2">
                    {SALON_CONFIG.openingHours.map((item) => (
                      <li
                        key={item.days}
                        className="flex flex-col gap-0.5 border-b border-gold/10 pb-2 text-sm sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="text-ivory/85">{item.days}</span>
                        <span className={item.isOpen ? "text-gold-light" : "text-ash"}>
                          {item.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div>
                  <p className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                    Téléphone & WhatsApp
                  </p>
                  <a
                    href={`tel:${SALON_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                    className="mt-1 block text-base text-ivory hover:text-gold-light"
                  >
                    {SALON_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={buildQuickWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-6 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Écrire sur WhatsApp</span>
              </a>
              <a
                href={SALON_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-6 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
              >
                <span>Itinéraire</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Carte thème sombre Dapaong (OpenStreetMap stylisée sans clé API) */}
          <div className="lg:col-span-7">
            <div className="relative h-[280px] w-full overflow-hidden border border-gold/25 bg-obsidian sm:h-[380px] lg:h-[460px]">
              <iframe
                title="Localisation exacte de Signature Beauty à Dapaong Pneu (Lavagerie), en face du Lycée Nassablé 2"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=0.194%2C10.875%2C0.206%2C10.887&layer=mapnik&marker=10.881094%2C0.200277"
                className="h-full w-full border-0 grayscale invert contrast-125 opacity-85"
              />
              <div className="pointer-events-none absolute inset-0 border border-gold/20 shadow-[inset_0_0_50px_rgba(8,8,8,0.65)]" />
              <a
                href={SALON_CONFIG.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group absolute bottom-4 left-4 border border-gold/40 bg-obsidian/90 px-4 py-2.5 backdrop-blur-md transition-colors hover:border-gold-light"
              >
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-light">
                  SIGNATURE BEAUTY · GOOGLE MAPS ↗
                </p>
                <p className="text-xs text-ivory/85">
                  Dapaong Pneu (Lavagerie) · Face Lycée Nassablé 2
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
