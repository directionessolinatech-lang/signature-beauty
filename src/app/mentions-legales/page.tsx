import Link from "next/link";
import type { Metadata } from "next";
import { SALON_CONFIG } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Mentions légales | Signature Beauty Dapaong",
};

export default function MentionsLegalesPage() {
  return (
    <main className="min-h-screen bg-obsidian px-5 py-20 text-ivory sm:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light hover:underline"
        >
          ← Retour à l&apos;accueil
        </Link>
        <h1 className="mt-8 font-serif text-4xl font-light text-ivory sm:text-5xl">
          Mentions légales
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-[1.8] text-ash">
          <section>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Éditeur du site
            </h2>
            <p className="mt-2 text-ivory/85">
              <strong>{SALON_CONFIG.name}</strong> — Salon de coiffure et d&apos;esthétique
              <br />
              Adresse : {SALON_CONFIG.address}
              <br />
              Téléphone : {SALON_CONFIG.phoneDisplay}
              <br />
              Email : {SALON_CONFIG.email}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Propriété intellectuelle
            </h2>
            <p className="mt-2">
              Tous les contenus présents sur ce site (textes, identité visuelle, monogramme SB,
              photographies et éléments graphiques) sont la propriété exclusive de{" "}
              {SALON_CONFIG.name} et ne peuvent être reproduits sans autorisation préalable.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Tarifs et réservations
            </h2>
            <p className="mt-2">
              Les tarifs affichés en Francs CFA (FCFA) sont indicatifs et peuvent évoluer selon la
              longueur ou la spécificité de la prestation après diagnostic au salon.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
