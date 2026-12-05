import { SALON_CONFIG } from "@/data/site-content";
import { CORE_SERVICES } from "@/data/services";

export function getHairSalonJsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://signaturebeauty.tg";

  return {
    "@context": "https://schema.org",
    "@type": ["HairSalon", "BeautySalon"],
    name: SALON_CONFIG.name,
    description:
      "Salon de coiffure homme, femme, enfant, manucure, pédicure et soin du visage à Dapaong (Togo). Hygiène irréprochable et réservation sur rendez-vous.",
    url: siteUrl,
    telephone: SALON_CONFIG.phoneDisplay,
    email: SALON_CONFIG.email,
    priceRange: "1500 FCFA - 25000 FCFA",
    currenciesAccepted: "XOF",
    paymentAccepted: "Cash, Mobile Money",
    address: {
      "@type": "PostalAddress",
      streetAddress: SALON_CONFIG.address,
      addressLocality: "Dapaong",
      addressRegion: "Savanes",
      addressCountry: "TG",
    },
    areaServed: {
      "@type": "City",
      name: "Dapaong",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 10.881094,
      longitude: 0.200277,
    },
    hasMap: SALON_CONFIG.mapsDirectionsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:30",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "11:00",
        closes: "18:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SALON_CONFIG.rating.score,
      reviewCount: SALON_CONFIG.rating.count,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Prestations Signature Beauty",
      itemListElement: CORE_SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };
}
