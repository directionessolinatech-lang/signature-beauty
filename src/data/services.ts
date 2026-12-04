export type ServiceIconType =
  | "scissors"
  | "brush"
  | "child"
  | "foot"
  | "hand"
  | "sparkles";

export type PricingCategory =
  | "Homme"
  | "Femme"
  | "Enfant"
  | "Mains & Pieds"
  | "Visage";

export interface CoreServiceCard {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconType;
  category: PricingCategory;
  defaultItemId: string;
}

export interface ServiceItem {
  id: string;
  category: PricingCategory;
  name: string;
  description: string;
  priceFcfa: number;
  durationMin: number;
  popular?: boolean;
}

/**
 * Les 6 cartes exactes de la grille Services (3x2).
 */
export const CORE_SERVICES: CoreServiceCard[] = [
  {
    id: "coiffure-homme",
    title: "COIFFURE HOMME",
    description: "Coupe, rasage, dégradé, barbe — style et précision au rendez-vous.",
    icon: "scissors",
    category: "Homme",
    defaultItemId: "homme-coupe-barbe",
  },
  {
    id: "coiffure-femme",
    title: "COIFFURE FEMME",
    description: "Brushing, couleur, lissage brésilien, extensions — beauté sans compromis.",
    icon: "brush",
    category: "Femme",
    defaultItemId: "femme-brushing-soin",
  },
  {
    id: "coiffure-enfant",
    title: "COIFFURE ENFANT",
    description: "Coupes douces, adaptées et ludiques pour les plus jeunes.",
    icon: "child",
    category: "Enfant",
    defaultItemId: "enfant-coupe-douce",
  },
  {
    id: "pedicure",
    title: "PÉDICURE",
    description: "Soin complet des pieds, gommage, vernis et bain relaxant.",
    icon: "foot",
    category: "Mains & Pieds",
    defaultItemId: "pedicure-spa",
  },
  {
    id: "manucure",
    title: "MANUCURE",
    description: "Pose gel, french, nail art créatif et soins des ongles.",
    icon: "hand",
    category: "Mains & Pieds",
    defaultItemId: "manucure-gel",
  },
  {
    id: "soin-visage",
    title: "SOIN DU VISAGE",
    description: "Nettoyage, gommage et masque pour une peau lumineuse et reposée.",
    icon: "sparkles",
    category: "Visage",
    defaultItemId: "visage-eclat",
  },
];

export const PRICING_CATEGORIES: PricingCategory[] = [
  "Homme",
  "Femme",
  "Enfant",
  "Mains & Pieds",
  "Visage",
];

/**
 * Catalogue tarifaire centralisé en FCFA — facile à ajuster.
 */
export const SERVICE_ITEMS: ServiceItem[] = [
  // HOMME
  {
    id: "homme-coupe",
    category: "Homme",
    name: "Coupe Signature & Dégradé",
    description: "Diagnostic, coupe tondeuse/ciseaux, finitions lame stérilisée & coiffage.",
    priceFcfa: 2500,
    durationMin: 35,
  },
  {
    id: "homme-coupe-barbe",
    category: "Homme",
    name: "Rituel Coupe + Barbe Sculptée",
    description: "Dégradé sur mesure, taille et traçage de barbe, serviette chaude apaisante.",
    priceFcfa: 4000,
    durationMin: 50,
    popular: true,
  },
  {
    id: "homme-barbe",
    category: "Homme",
    name: "Soin Barbe & Rasage Traditionnel",
    description: "Contours précis, huile nourrissante et soin après-rasage calmant.",
    priceFcfa: 2000,
    durationMin: 25,
  },
  {
    id: "homme-locks",
    category: "Homme",
    name: "Entretien Twist / Locks & Contours",
    description: "Reprise nette des racines, hydratation du cuir chevelu et contours.",
    priceFcfa: 5000,
    durationMin: 60,
  },

  // FEMME
  {
    id: "femme-brushing-soin",
    category: "Femme",
    name: "Shampoing Traitant & Brushing Soyeux",
    description: "Bain hydratant, massage crânien, brushing fluide et sérum brillance.",
    priceFcfa: 6000,
    durationMin: 60,
    popular: true,
  },
  {
    id: "femme-lissage",
    category: "Femme",
    name: "Lissage Brésilien / Soin Kératine",
    description: "Discipline durable, douceur miroir et protection contre l'humidité.",
    priceFcfa: 25000,
    durationMin: 150,
  },
  {
    id: "femme-couleur",
    category: "Femme",
    name: "Coloration & Reflets Lumière",
    description: "Couleur sans agression, soin fixateur d'éclat et coiffage.",
    priceFcfa: 15000,
    durationMin: 90,
  },
  {
    id: "femme-extensions",
    category: "Femme",
    name: "Pose d'Extensions & Finitions",
    description: "Pose soignée, fondu naturel et mise en forme sur mesure.",
    priceFcfa: 18000,
    durationMin: 120,
  },

  // ENFANT
  {
    id: "enfant-coupe-douce",
    category: "Enfant",
    name: "Coupe Enfant Douce (2 à 12 ans)",
    description: "Accueil patient et ludique, matériel silencieux et finition soignée.",
    priceFcfa: 1500,
    durationMin: 30,
    popular: true,
  },
  {
    id: "enfant-tresses",
    category: "Enfant",
    name: "Tresses & Coiffage Enfant",
    description: "Tresses légères sans tension excessive, soin hydratant doux.",
    priceFcfa: 3500,
    durationMin: 60,
  },

  // MAINS & PIEDS
  {
    id: "manucure-classique",
    category: "Mains & Pieds",
    name: "Manucure Soignée & Vernis Classique",
    description: "Limage, soin des cuticules, massage des mains et pose de vernis.",
    priceFcfa: 3500,
    durationMin: 40,
  },
  {
    id: "manucure-gel",
    category: "Mains & Pieds",
    name: "Pose Gel, French ou Nail Art",
    description: "Tenue longue durée, galbe fin et finitions créatives sur mesure.",
    priceFcfa: 7500,
    durationMin: 75,
    popular: true,
  },
  {
    id: "pedicure-spa",
    category: "Mains & Pieds",
    name: "Pédicure Spa Complète",
    description: "Bain tiède aromatique, gommage exfoliant, soin talons, massage & vernis.",
    priceFcfa: 6500,
    durationMin: 60,
    popular: true,
  },

  // VISAGE
  {
    id: "visage-eclat",
    category: "Visage",
    name: "Soin du Visage Éclat & Pureté",
    description: "Nettoyage profond, vapeur douce, gommage enzymatique et masque lumineux.",
    priceFcfa: 8000,
    durationMin: 55,
    popular: true,
  },
  {
    id: "visage-hydra",
    category: "Visage",
    name: "Rituel Hydratation Intense",
    description: "Massage facial drainant, sérum réparateur et masque apaisant.",
    priceFcfa: 10000,
    durationMin: 65,
  },
];
