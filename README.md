# Signature Beauty — Site Vitrine & Réservation WhatsApp (Dapaong, Togo)

Site vitrine haut de gamme (**Black & Gold**) pour le salon de coiffure et d'esthétique **Signature Beauty** à Dapaong. Conçu sans base de données ni serveur lourd pour offrir une vitesse maximale sur mobile en Afrique de l'Ouest et un tunnel de réservation fluide directement relié à WhatsApp + fichier calendrier `.ics`.

---

## Démarrage rapide

```bash
# 1. Installer les dépendances
pnpm install

# 2. Copier les variables d'environnement
cp .env.example .env.local

# 3. Lancer le serveur de développement
pnpm dev
```

Puis ouvrir `http://localhost:3000`.

---

## Personnaliser les données du salon

Tout le contenu est centralisé dans `src/data/` :

| Fichier | Contenu modifiable |
| :--- | :--- |
| `src/data/site-content.ts` | Adresse exacte à Dapaong, numéro WhatsApp (`+228`), horaires, histoire, équipe, galerie, avant/après |
| `src/data/services.ts` | Les 6 cartes Services et tous les tarifs en FCFA / durées |
| `src/data/faq-reviews.ts` | Questions fréquentes et avis clients |

### Numéro WhatsApp en production
Renseignez votre vrai numéro au format international sans `+` ni espaces dans `.env.local` (ou dans les variables d'environnement Vercel) :
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=22890123456
NEXT_PUBLIC_SITE_URL=https://signaturebeauty.tg
```

### Remplacer les visuels provisoires
Déposez vos vraies photos dans `public/images/` (format recommandé `.jpg` ou `.webp`, poids < 250 Ko pour la fluidité mobile) puis mettez à jour les chemins dans `src/data/site-content.ts` et `HeroSection.tsx`.

---

## Vérifications qualité & Déploiement Vercel

```bash
pnpm typecheck
pnpm lint
pnpm build
```

1. Poussez le projet sur GitHub / GitLab.
2. Importez le dépôt sur **Vercel** (framework détecté automatiquement : Next.js).
3. Ajoutez `NEXT_PUBLIC_WHATSAPP_NUMBER` et `NEXT_PUBLIC_SITE_URL` dans *Environment Variables*.
4. Déployez : `sitemap.xml`, `robots.txt` et les données structurées JSON-LD (`HairSalon` / `BeautySalon`) sont prêts pour le référencement local à Dapaong.
