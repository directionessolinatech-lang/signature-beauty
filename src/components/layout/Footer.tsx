import Link from "next/link";
import { MonogramSB } from "@/components/core/MonogramSB";
import { NAV_LINKS, SALON_CONFIG } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/20 bg-obsidian pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <MonogramSB className="h-10 w-10" />
              <div>
                <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-ivory">
                  SIGNATURE BEAUTY
                </p>
                <p className="font-serif text-xs italic text-gold/80">
                  Dapaong · Togo
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-[1.7] text-ash">
              Salon de coiffure et d&apos;esthétique pour hommes, femmes et enfants. Propreté,
              sérieux et soin du début à la fin.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-gold-underline hover:text-gold-light">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-gold">
              Rendez-vous & Réseaux
            </p>
            <p className="mt-4 text-sm text-ivory/85">{SALON_CONFIG.address}</p>
            <p className="mt-1.5 text-sm text-gold-light">{SALON_CONFIG.phoneDisplay}</p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-display uppercase tracking-[0.2em] text-ash">
              <a
                href={SALON_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light"
              >
                Instagram
              </a>
              <a
                href={SALON_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light"
              >
                TikTok
              </a>
              <a
                href={SALON_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-light"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Wordmark surdimensionné */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-y border-gold/15 py-6 text-center"
        >
          <p className="font-serif text-[clamp(1.6rem,8.5vw,8.5rem)] font-light uppercase leading-none tracking-[0.06em] text-gold/15 sm:tracking-[0.08em]">
            SIGNATURE BEAUTY
          </p>
        </div>

        {/* Mentions bas de page */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-ash sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SALON_CONFIG.name} — Dapaong. Fait avec soin.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/mentions-legales" className="hover:text-gold-light">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-gold-light">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
