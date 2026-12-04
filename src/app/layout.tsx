import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import { getHairSalonJsonLd } from "@/lib/seo";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://signaturebeauty.tg";

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Signature Beauty Dapaong | Salon de coiffure, manucure & esthétique",
  description:
    "Salon de coiffure homme, femme et enfant, manucure, pédicure et soin du visage à Dapaong (Togo). Propreté irréprochable, soins sur mesure et réservation en ligne.",
  keywords: [
    "salon de coiffure Dapaong",
    "manucure pédicure Dapaong",
    "coiffure homme femme enfant Dapaong",
    "soin du visage Dapaong Togo",
    "Signature Beauty Dapaong",
  ],
  openGraph: {
    type: "website",
    locale: "fr_TG",
    url: siteUrl,
    siteName: "Signature Beauty",
    title: "Signature Beauty Dapaong — L'élégance, signée à Dapaong",
    description:
      "Salon de coiffure et d'esthétique premium à Dapaong (Togo) pour hommes, femmes et enfants. Réservation simple et rapide.",
    images: [
      {
        url: "/images/hero-salon.jpg",
        width: 1200,
        height: 675,
        alt: "Signature Beauty — Salon de coiffure et esthétique à Dapaong",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Signature Beauty Dapaong",
    description:
      "Coiffure homme, femme, enfant, manucure, pédicure et soin du visage à Dapaong.",
    images: ["/images/hero-salon.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getHairSalonJsonLd();

  return (
    <html lang="fr">
      <body className="bg-obsidian text-ivory antialiased">
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-light focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-obsidian"
        >
          Aller au contenu principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
