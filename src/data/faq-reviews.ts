export interface ReviewItem {
  id: string;
  author: string;
  service: string;
  rating: number;
  quote: string;
  source: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    author: "Ibrahim T.",
    service: "Coiffure Homme & Barbe",
    rating: 5,
    quote:
      "Enfin un salon vraiment professionnel à Dapaong. Hygiène irréprochable, dégradé millimétré et zéro attente grâce au rendez-vous.",
    source: "Client vérifié",
  },
  {
    id: "r2",
    author: "Mariam K.",
    service: "Manucure Gel & Pédicure",
    rating: 5,
    quote:
      "J'ai adoré le calme du lieu et la délicatesse du soin des pieds. Mon vernis gel a tenu plus de trois semaines sans bouger.",
    source: "Cliente vérifiée",
  },
  {
    id: "r3",
    author: "Jean-Luc D.",
    service: "Coiffure Enfant",
    rating: 5,
    quote:
      "Mon fils avait peur de la tondeuse ailleurs. Ici l'équipe a pris le temps avec beaucoup de douceur, il repart avec le sourire.",
    source: "Parent à Dapaong",
  },
  {
    id: "r4",
    author: "Balkissou S.",
    service: "Réservation Diaspora",
    rating: 5,
    quote:
      "Depuis Lomé, j'ai réservé en 2 minutes sur WhatsApp pour offrir un soin complet à ma mère à Dapaong. Accueil royal.",
    source: "Cliente diaspora",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-horaires",
    question: "Quels sont vos horaires d'ouverture à Dapaong ?",
    answer:
      "Le salon vous accueille du mardi au samedi de 08h30 à 20h00, et le dimanche de 11h00 à 18h00. Le lundi est réservé à la maintenance et à la stérilisation approfondie du matériel.",
  },
  {
    id: "faq-rdv",
    question: "Est-il obligatoire de réserver à l'avance ?",
    answer:
      "Nous recevons en priorité sur rendez-vous afin de vous garantir zéro attente et un créneau dédié. Vous pouvez réserver en moins d'une minute sur cette page puis envoyer votre confirmation sur WhatsApp.",
  },
  {
    id: "faq-hygiene",
    question: "Comment garantissez-vous l'hygiène et la propreté des outils ?",
    answer:
      "Chaque peigne, ciseau, tête de tondeuse et pince à cuticules est nettoyé puis stérilisé entre chaque client. Les lames de rasoir sont à usage unique et les serviettes sont renouvelées pour chaque prestation.",
  },
  {
    id: "faq-enfants",
    question: "Accueillez-vous les jeunes enfants et à partir de quel âge ?",
    answer:
      "Oui, nous accueillons les enfants dès 2 ans dans une ambiance calme et bienveillante, avec des coupes adaptées et des tondeuses silencieuses. Vous pouvez cocher l'option « Réserver pour un enfant » directement dans le tunnel de réservation.",
  },
  {
    id: "faq-paiement",
    question: "Comment se déroule le paiement ?",
    answer:
      "La réservation en ligne est gratuite et le règlement s'effectue sur place au salon en espèces (FCFA) ou par Mobile Money (Mixx by Yas / T-Money et Flooz). Pour la diaspora qui réserve pour un proche, le règlement à distance via Mobile Money est également possible sur WhatsApp.",
  },
  {
    id: "faq-annulation",
    question: "Puis-je modifier ou annuler mon rendez-vous ?",
    answer:
      "Oui, sans frais. Il suffit de nous prévenir au moins 3 heures à l'avance par WhatsApp ou téléphone afin que nous puissions libérer le créneau pour un autre client.",
  },
];
