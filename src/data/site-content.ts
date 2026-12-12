export interface SalonConfig {
  name: string;
  tagline: string;
  city: string;
  country: string;
  address: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  instagramUrl: string;
  tiktokUrl: string;
  facebookUrl: string;
  mapsEmbedQuery: string;
  mapsDirectionsUrl: string;
  openingHours: {
    days: string;
    hours: string;
    isOpen: boolean;
  }[];
  rating: {
    score: string;
    count: number;
  };
}

export const SALON_CONFIG: SalonConfig = {
  name: "Signature Beauty",
  tagline: "L'élégance, signée à Dapaong.",
  city: "Dapaong",
  country: "Togo",
  address: "Dapaong Pneu (Lavagerie), en face du Lycée Nassablé 2 — Dapaong, Togo",
  phoneDisplay: "+228 70 30 49 84",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "22870304984",
  email: "contact@signaturebeauty.tg",
  instagramUrl: "https://instagram.com",
  tiktokUrl: "https://www.tiktok.com/@beautysignature8",
  facebookUrl: "https://facebook.com",
  mapsEmbedQuery: "Lycée+Nassablé+2,Dapaong,Togo",
  mapsDirectionsUrl: "https://maps.app.goo.gl/GLmcPBeJzhDTd1Zj6",
  openingHours: [
    { days: "Mardi – Samedi", hours: "08h30 – 20h00", isOpen: true },
    { days: "Dimanche", hours: "11h00 – 18h00", isOpen: true },
    { days: "Lundi", hours: "Fermé (Entretien & stérilisation)", isOpen: false },
  ],
  rating: {
    score: "4.9",
    count: 148,
  },
};

export const BRAND_STORY = {
  eyebrow: "NOTRE HISTOIRE",
  title: "Un refuge de maîtrise et de sérénité au cœur de Dapaong.",
  quote:
    "« Signature Beauty est né d'un constat simple : à Dapaong, les hommes, les femmes et les enfants méritaient un espace de beauté vraiment professionnel. Un lieu propre, sérieux, où chaque prestation — coiffure, manucure, pédicure — serait soignée du début à la fin. »",
  secondaryParagraph:
    "Que vous veniez préparer un événement, entretenir votre coupe habituelle ou offrir un moment d'attention à un proche depuis la diaspora, nous accueillons chaque client avec la même exigence d'hygiène, de ponctualité et de précision.",
  values: [
    {
      title: "Propreté",
      description: "Outils stérilisés entre chaque client, linge frais et postes impeccables.",
    },
    {
      title: "Sérieux",
      description: "Créneaux respectés, écoute attentive et conseils adaptés à votre texture.",
    },
    {
      title: "Soin du début à la fin",
      description: "Produits sélectionnés, gestes doux et finitions vérifiées sous tous les angles.",
    },
  ],
  stats: [
    { value: 100, suffix: "", label: "Clients satisfaits" },
    { value: 1, suffix: " an", label: "D'expérience" },
    { prefix: "+ ", value: 100, suffix: "", label: "Prestations soignées" },
    { value: 4.9, suffix: "/5", label: "Note moyenne", decimals: 1 },
  ] as {
    value: number;
    prefix?: string;
    suffix: string;
    label: string;
    decimals?: number;
  }[],
};

export const NAV_LINKS = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Galerie", href: "#galerie" },
  { label: "À propos", href: "#a-propos" },
  { label: "Avis", href: "#avis" },
  { label: "Contact", href: "#contact" },
];

export const SAVOIR_FAIRE_STEPS = [
  {
    step: "01",
    label: "ACCUEIL",
    title: "L'écoute & le diagnostic",
    description:
      "Un accueil calme et personnalisé dès votre arrivée. Nous analysons votre cheveu, votre peau ou vos ongles avant de toucher aux outils.",
    image: "/images/salon/salon-espace.jpg",
  },
  {
    step: "02",
    label: "SOIN",
    title: "Le geste maîtrisé",
    description:
      "Hygiène rigoureuse, matériel désinfecté et protocoles adaptés aux hommes, aux femmes comme aux enfants, sans précipitation.",
    image: "/images/salon/salon-coiffure.jpg",
  },
  {
    step: "03",
    label: "FINITION",
    title: "L'attention au détail",
    description:
      "Contours millimétrés, brillance naturelle, cuticules nettes : chaque finition est contrôlée avec exigence.",
    image: "/images/salon/salon-onglerie.jpg",
  },
  {
    step: "04",
    label: "RÉSULTAT",
    title: "L'allure signature",
    description:
      "Vous repartez détendu(e), confiant(e) et prêt(e) — avec les conseils simples pour prolonger l'éclat chez vous.",
    image: "/images/salon/salon-studio-live.jpg",
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image?: string;
  avatarEmoji?: string;
  imagePosition?: string;
  bookable?: boolean;
  bookingLabel?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "lamboni-gael",
    name: "LAMBONI Gaël",
    role: "Directeur Général",
    specialty: "Fondateur — Direction, accueil d'exception et exigence qualité au salon",
    experience: "Direction",
    image: "/images/team-lamboni-gael.jpeg",
    imagePosition: "object-[50%_15%]",
    bookable: false,
  },
  {
    id: "sedik",
    name: "Sedik à Dapaong",
    role: "Premier Coiffeur & Barbier",
    specialty: "Dégradés précis, contours rasoir, locks & barbe sculptée",
    experience: "Coiffeur principal",
    image: "/images/team-sedik.jpeg",
    imagePosition: "object-[50%_20%]",
    bookable: true,
    bookingLabel: "Réserver avec Sedik à Dapaong",
  },
  {
    id: "eli",
    name: "Eli",
    role: "Deuxième Coiffeur & Barbier",
    specialty: "Coupes homme & enfant, dégradés progressifs et finitions nettes",
    experience: "Coiffeur expert",
    image: "/images/team-eli.jpeg",
    imagePosition: "object-[50%_35%]",
    bookable: true,
    bookingLabel: "Réserver avec Eli",
  },
  {
    id: "mme-lady",
    name: "Mme Lady",
    role: "Secrétaire & Caissière",
    specialty: "Accueil chaleureux, orientation client, prise de rendez-vous & gestion de caisse",
    experience: "Accueil & Caisse",
    image: "/images/team-lady.png",
    imagePosition: "object-[50%_25%]",
    bookable: false,
  },
  {
    id: "amandine",
    name: "Amandine",
    role: "Experte Tresses & Esthétique",
    specialty:
      "Tresses soignées, manucure & pédicure spa, et soins du visage sur mesure pour révéler votre éclat naturel.",
    experience: "Beauté & Soins",
    avatarEmoji: "💁🏾‍♀️",
    bookable: true,
    bookingLabel: "Réserver avec Amandine",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: "Coiffure Homme" | "Coiffure Femme" | "Manucure & Pédicure" | "Soin du Visage";
  image: string;
  aspect: "portrait" | "square" | "tall";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Dégradé fondu & contours précis",
    category: "Coiffure Homme",
    image: "/images/gallery-homme.jpg",
    aspect: "portrait",
  },
  {
    id: "g2",
    title: "Brushing soyeux & reflets chauds",
    category: "Coiffure Femme",
    image: "/images/savoir-resultat.jpg",
    aspect: "tall",
  },
  {
    id: "g3",
    title: "Espace manucure & pédicure spa",
    category: "Manucure & Pédicure",
    image: "/images/salon/salon-onglerie.jpg",
    aspect: "portrait",
  },
  {
    id: "g4",
    title: "Postes de coiffure & miroirs signature",
    category: "Coiffure Homme",
    image: "/images/salon/salon-coiffure.jpg",
    aspect: "portrait",
  },
  {
    id: "g5",
    title: "Atmosphère du salon à Dapaong",
    category: "Coiffure Femme",
    image: "/images/salon/salon-espace.jpg",
    aspect: "square",
  },
  {
    id: "g6",
    title: "Studio coiffure & tresses en action",
    category: "Coiffure Femme",
    image: "/images/salon/salon-studio-live.jpg",
    aspect: "portrait",
  },
  {
    id: "g7",
    title: "Soin purifiant & éclat du visage",
    category: "Soin du Visage",
    image: "/images/gallery-visage.svg",
    aspect: "portrait",
  },
];

export const BEFORE_AFTER_COMPARISON = {
  title: "Coupe, contours & finition studio",
  subtitle: "Glissez le curseur pour comparer avant et après le passage entre nos mains à Dapaong.",
  beforeImage: "/images/before-hair.png",
  afterImage: "/images/after-hair.png",
  beforeLabel: "Avant",
  afterLabel: "Après coupe Signature",
};
