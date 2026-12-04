import Link from "next/link";
import type { Metadata } from "next";
import { SALON_CONFIG } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Politique de confidentialité | Signature Beauty Dapaong",
};

export default function ConfidentialitePage() {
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
          Politique de confidentialité
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-[1.8] text-ash">
          <section>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Données collectées
            </h2>
            <p className="mt-2">
              Ce site vitrine ne stocke aucune donnée personnelle dans une base de données tierce.
              Les informations renseignées dans le tunnel de réservation (nom, téléphone, email
              optionnel, remarque) servent uniquement à préparer votre message de rendez-vous
              WhatsApp et votre fichier calendrier (.ics) directement depuis votre navigateur.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Cookies & stockage local
            </h2>
            <p className="mt-2">
              Un indicateur temporaire de session (<code className="text-ivory">sessionStorage</code>)
              est utilisé uniquement pour ne pas rejouer l&apos;animation d&apos;ouverture à chaque
              navigation.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Contact
            </h2>
            <p className="mt-2">
              Pour toute question relative à vos échanges avec le salon, contactez-nous à{" "}
              <a href={`mailto:${SALON_CONFIG.email}`} className="text-gold-light hover:underline">
                {SALON_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
