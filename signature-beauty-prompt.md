# Prompt complet : Site premium « Signature Beauty »

> Prompt prêt à copier-coller dans Claude Code, Cursor, Lovable, v0 ou tout autre outil de génération.
> Direction visuelle : fond noir profond, accents or, typographie espacée en capitales, icônes fines au trait (d'après la maquette des services).

---

## RÔLE

Tu es un directeur artistique senior + développeur front-end/full-stack expert, spécialisé dans les sites de luxe pour le secteur beauté/bien-être. Tu livres un site de niveau agence premium (valeur 10 000 $) : design irréprochable, animations fluides, performance maximale, conversion optimisée.

---

## PROJET

Site vitrine + réservation en ligne pour **Signature Beauty**, salon de coiffure et d'esthétique situé à **Dapaong (Togo)**.

Histoire de la marque (à utiliser dans la section « À propos ») :

> « Signature Beauty est né d'un constat simple : à Dapaong, les hommes, les femmes et les enfants méritaient un espace de beauté vraiment professionnel. Un lieu propre, sérieux, où chaque prestation — coiffure, manucure, pédicure — serait soignée du début à la fin. »

- **Langue du site** : français (structure prête pour ajouter l'anglais).
- **Cibles** : hommes, femmes, enfants/parents, clientèle locale + diaspora qui réserve pour la famille.
- **Objectifs** : (1) inspirer confiance et prestige, (2) générer un maximum de réservations, (3) être trouvé sur Google à Dapaong.

---

## SERVICES (6 cartes, contenu exact)

| # | Titre | Description | Icône |
|---|-------|-------------|-------|
| 1 | COIFFURE HOMME | Coupe, rasage, dégradé, barbe — style et précision au rendez-vous. | Ciseaux |
| 2 | COIFFURE FEMME | Brushing, couleur, lissage brésilien, extensions — beauté sans compromis. | Pinceau / vernis |
| 3 | COIFFURE ENFANT | Coupes douces, adaptées et ludiques pour les plus jeunes. | Enfant |
| 4 | PÉDICURE | Soin complet des pieds, gommage, vernis et bain relaxant. | Pied |
| 5 | MANUCURE | Pose gel, french, nail art créatif et soins des ongles. | Main |
| 6 | SOIN DU VISAGE | Nettoyage, gommage et masque pour une peau lumineuse et reposée. | Étincelles |

---

## DIRECTION ARTISTIQUE

- **Style** : luxe sombre, éditorial, minimaliste, « black & gold ».
- **Palette** :
  - Fond principal : `#080808` (noir profond)
  - Surfaces : `#0F0F0F` / `#141414`
  - Or principal : `#C9A84C` (dégradé subtil vers `#E6C76A` pour hover/boutons)
  - Texte principal : `#F5F1E8` (blanc cassé chaud)
  - Texte secondaire : `#9A9A9A`
  - Lignes/bordures : or à 15-20 % d'opacité (fines grilles de 1px comme sur la maquette)
- **Typographie** :
  - Titres : serif élégante et contrastée (Playfair Display ou Cormorant Garamond) pour les grands titres hero
  - Sous-titres de section/labels : Montserrat en capitales, graisse 600, letter-spacing très large (0.3em), comme « COIFFURE HOMME »
  - Texte courant : Inter, 16-18px, interligne 1.7
- **Icônes** : SVG fines au trait (stroke 1.5px), couleur or, cohérentes entre elles (style Lucide/Phosphor Light).
- **Détails signature** : curseur personnalisé (point doré qui suit la souris avec traîne légère), fines lignes dorées séparatrices, grain/noise subtil sur le fond, lueur dorée au survol des cartes.
- **Photographie** : emplacements prévus pour de vraies photos du salon et des réalisations (placeholders haut de gamme en attendant), traitement sombre contrasté, ratio cohérent. Overlay dégradé noir pour garantir la lisibilité.

---

## STRUCTURE DES PAGES / SECTIONS (one-page premium + pages dédiées)

1. **Header sticky** : logo « SIGNATURE BEAUTY » (wordmark en capitales espacées + monogramme SB doré), menu (Accueil, Services, Tarifs, Galerie, À propos, Avis, Contact), bouton CTA « Réserver » doré. Devient translucide avec flou (backdrop-blur) au scroll. Menu burger plein écran animé sur mobile.

2. **Hero plein écran** : vidéo/photo de fond sombre avec overlay, grand titre serif (ex. « L'élégance, signée à Dapaong. »), sous-titre court, 2 boutons (« Réserver maintenant » doré plein / « Découvrir nos services » contour or), indicateur de scroll animé. Bandeau de réassurance en bas : ⭐ Note clients · Hygiène irréprochable · Sur rendez-vous · Hommes, Femmes, Enfants.

3. **À propos / Notre histoire** : texte de l'histoire de la marque, mise en page éditoriale asymétrique (photo + texte), chiffres clés animés en compteur (clients satisfaits, années d'expérience, prestations réalisées, note moyenne), 3 valeurs : Propreté · Sérieux · Soin du début à la fin.

4. **Services** : grille 3×2 identique à la maquette fournie (cellules séparées par de fines lignes dorées, icône or, titre en capitales espacées, description grise). Au survol : lueur dorée, léger décalage, flèche « Réserver ce soin ». Un clic ouvre la réservation avec le service présélectionné.

5. **Tarifs** : liste élégante par catégorie avec onglets (Homme / Femme / Enfant / Mains & Pieds / Visage), prix en FCFA, durée estimée, bouton réserver sur chaque ligne. Prix gérés depuis un fichier de données/CMS facile à modifier.

6. **Galerie avant/après + réalisations** : grille masonry avec lightbox, filtres par catégorie, slider avant/après interactif (comparaison glissante), lien vers Instagram/TikTok.

7. **L'équipe** : cartes des coiffeurs/esthéticiennes (photo, nom, spécialité), bouton « Réserver avec [prénom] ».

8. **Avis clients** : carrousel de témoignages avec étoiles dorées, prénom, service. Prévoir intégration future des avis Google.

9. **Section Réservation (cœur du site)** : voir détails plus bas.

10. **FAQ** : accordéon (horaires, annulation, paiement, accueil des enfants, produits utilisés, hygiène).

11. **Contact & localisation** : carte (Google Maps/OpenStreetMap en thème sombre), adresse à Dapaong, horaires d'ouverture, téléphone, bouton WhatsApp, itinéraire, liens réseaux sociaux.

12. **Footer** : logo, navigation, horaires, contacts, réseaux, mentions légales, politique de confidentialité, signature « Fait avec soin ».

---

## SYSTÈME DE RÉSERVATION (fonctionnalités détaillées)

Tunnel en 4 étapes fluides, avec barre de progression dorée, sans rechargement de page :

1. **Choix du/des service(s)** (multi-sélection, durée et prix cumulés en direct). Option « Réserver pour un enfant ».
2. **Choix du professionnel** (ou « Peu importe »).
3. **Date & créneau** : calendrier élégant, créneaux horaires disponibles calculés selon la durée totale, horaires d'ouverture, jours fermés, créneaux déjà pris bloqués.
4. **Coordonnées & confirmation** : nom, téléphone (format Togo +228 par défaut), email optionnel, note/remarque. Récapitulatif clair avant validation.

**Après validation :**
- Écran de confirmation animé (coche dorée) + bouton « Ajouter à mon calendrier » (.ics).
- Notification WhatsApp/SMS/email au client et au salon (API WhatsApp Business ou lien wa.me pré-rempli en solution de repli).
- Rappel automatique 24 h avant.
- Possibilité d'annuler/modifier via un lien unique.

**Back-office admin (protégé par login) :**
- Tableau de bord : réservations du jour/semaine, statistiques.
- Gestion des services, tarifs, durées, équipe, horaires, jours de congé.
- Validation/refus/annulation de rendez-vous, vue calendrier.
- Liste clients avec historique.
- Export CSV.

**Paiement** : réservation gratuite par défaut avec paiement sur place ; prévoir l'option d'acompte via Mobile Money (T-Money / Flooz) en extension.

---

## DIRECTION ANIMATION & EFFET WOW (priorité absolue)

Le site doit donner l'impression d'un film de luxe, pas d'une page web classique. Chaque scroll, chaque survol, chaque clic doit procurer une sensation de fluidité, de précision et de prestige.

**Principe directeur** : « mouvement lent, doux et intentionnel » (easing `cubic-bezier(0.22, 1, 0.36, 1)`, durées 0.8 s à 1.4 s pour les grandes animations, 0.3 s pour les micro-interactions). Jamais d'animation brusque, gadget ou clignotante.

### 1. Stack d'animation
- **GSAP + ScrollTrigger** pour les séquences de scroll complexes (pinning, scrubbing, timelines).
- **Framer Motion** pour les transitions de pages, d'états et de composants React.
- **Lenis** pour un smooth scroll inertiel, synchronisé avec ScrollTrigger.
- **Three.js / React Three Fiber** (léger, optionnel) ou canvas 2D pour un effet de particules dorées dans le hero.
- **Lottie** ou SVG animé (stroke-dashoffset) pour les icônes et le monogramme.

### 2. Séquence d'ouverture (loader cinématique)
- Écran noir. Le monogramme « SB » se dessine en traits dorés (SVG stroke animé), puis se remplit d'un dégradé or.
- Le wordmark « SIGNATURE BEAUTY » apparaît lettre par lettre avec un letter-spacing qui s'écarte doucement.
- Un compteur de chargement fin (0 → 100) en bas, puis le rideau noir se lève vers le haut (clip-path) pour révéler le hero.
- Durée totale : 2,5 s maximum, ignorable, affiché une seule fois par session.

### 3. Hero spectaculaire
- Fond : vidéo en boucle sombre et lente (ciseaux, gestes de coiffure, reflets) ou image plein écran avec léger zoom lent continu (Ken Burns), overlay dégradé noir.
- Particules/poussière d'or flottantes réagissant légèrement à la souris (parallax multi-couches).
- Titre géant en serif, révélé ligne par ligne via masque (translateY 110 % → 0), mots-clés en or avec effet shimmer (reflet doré qui traverse le texte toutes les 6 s).
- Boutons magnétiques : ils suivent subtilement le curseur, avec ripple doré au clic.
- Indicateur de scroll : ligne dorée verticale qui se remplit en boucle.
- Au scroll, le hero se réduit (scale 0.92 + arrondi des coins) pendant que la section suivante monte par-dessus.

### 4. Animations par section
- **À propos** : texte révélé mot par mot au scroll (opacité gris sombre → blanc cassé, effet « scrub »). Image avec parallax inversé et révélation par clip-path (rideau doré). Compteurs qui s'animent avec easing à l'entrée à l'écran.
- **Services (grille 3×2)** : apparition en cascade (stagger 0.1 s). Les lignes de la grille se dessinent en or (scaleX/scaleY de 0 à 1). Au survol : lueur dorée radiale qui suit la souris à l'intérieur de la carte (spotlight), icône animée (ciseaux qui s'ouvrent et se ferment, étincelles qui scintillent, main qui s'incline légèrement), titre dont le letter-spacing s'élargit, flèche « Réserver » qui glisse depuis la gauche. Inclinaison 3D très légère (tilt) sur desktop.
- **Tarifs** : onglets avec indicateur doré coulissant (`layoutId` Framer Motion). Les lignes de prix apparaissent en cascade, avec une ligne pointillée qui se dessine entre le nom et le prix.
- **Galerie** : masonry avec images qui se dévoilent au scroll (clip-path + zoom-out), survol avec voile sombre et icône « + », lightbox en transition partagée (shared element). Slider avant/après avec poignée dorée fluide, glisser au doigt sur mobile.
- **Équipe** : cartes avec image en niveaux de gris qui passe en couleur au survol, nom qui se révèle, bouton « Réserver avec… » qui monte.
- **Avis** : carrousel en drag/swipe avec inertie, étoiles dorées qui s'allument une à une, citation en grand serif.
- **Section horizontale immersive (wow)** : section « Notre savoir-faire » en scroll horizontal épinglé (pin) présentant 3-4 étapes de l'expérience client (Accueil → Soin → Finition → Résultat) avec grandes images et textes.
- **Marquee** : bandeau défilant infini entre deux sections (« HOMMES · FEMMES · ENFANTS · COIFFURE · MANUCURE · PÉDICURE · SOIN DU VISAGE ») en capitales espacées, texte contour or / plein en alternance, vitesse variable selon la vitesse du scroll.
- **Réservation** : transitions entre étapes en slide + fade, barre de progression dorée qui se remplit en douceur, créneaux horaires en cascade, jour sélectionné avec halo doré pulsé, confirmation finale avec coche dorée dessinée en SVG et pluie de confettis/étincelles dorées discrète.
- **FAQ** : accordéon avec hauteur animée, icône + qui pivote en ×.
- **Footer** : grand wordmark « SIGNATURE BEAUTY » surdimensionné qui se révèle au scroll jusqu'au bas de page.

### 5. Éléments globaux
- **Curseur personnalisé** : point doré + anneau fin en retard (lerp). L'anneau grossit sur les liens, affiche « Voir », « Glisser » ou « Réserver » selon le contexte, et se transforme en loupe sur les images. Désactivé sur tactile.
- **Transitions de pages** : rideau doré/noir qui balaie l'écran (ou fondu avec léger zoom) entre les routes.
- **Header** : se masque en scrollant vers le bas, réapparaît en remontant, avec flou et bordure dorée fine progressive. Barre de progression de lecture en or tout en haut.
- **Menu mobile** : plein écran, liens apparaissant en cascade avec masque, grands titres serif, boutons sociaux en bas.
- **Liens** : soulignement animé (ligne dorée qui se dessine de gauche à droite et se retire par la droite).
- **Grain/noise animé** très subtil sur tout le site pour un effet pellicule.
- **Bouton WhatsApp flottant** avec pulsation douce.
- **Skeleton screens** dorés pendant les chargements.

### 6. Garde-fous de performance et d'accessibilité
- Animer uniquement `transform` et `opacity` (GPU), jamais width/height/top/left.
- `will-change` utilisé avec parcimonie, pas d'animations hors écran (IntersectionObserver).
- 60 fps visés sur un smartphone Android d'entrée de gamme : détecter les appareils faibles (`navigator.hardwareConcurrency`, connexion lente) et basculer sur une version allégée (sans particules, sans parallax lourd, sans vidéo).
- Vidéo hero compressée (< 3 Mo, WebM + MP4, poster en WebP), chargement différé.
- Respecter `prefers-reduced-motion` : remplacer par de simples fondus.
- Aucun contenu critique (texte, CTA réserver) dissimulé tant que l'animation n'est pas terminée : le contenu doit rester lisible et cliquable même si JS est lent.

### 7. Critères « magnifique » à respecter
- Une seule animation vedette par écran, le reste doit rester discret.
- Rythme : alternance de sections denses et de grands silences visuels.
- Typographie surdimensionnée (titres jusqu'à 10-14 vw sur desktop) pour l'impact éditorial.
- Cohérence : mêmes easings, mêmes durées, mêmes distances de déplacement partout.
- Chaque animation doit servir la hiérarchie ou l'émotion, jamais la décoration seule.
- Tester le rendu sur iPhone, Android moyen de gamme, laptop et écran 4K.

---

## STACK TECHNIQUE RECOMMANDÉE

- Next.js 14+ (App Router) + TypeScript + Tailwind CSS
- GSAP + ScrollTrigger, Framer Motion, Lenis
- shadcn/ui pour les composants de base (restylés en black & gold)
- Base de données : Supabase (PostgreSQL + auth) ou Prisma + PostgreSQL
- Emails : Resend ; WhatsApp : lien wa.me ou API WhatsApp Business
- Déploiement : Vercel
- Variables d'environnement documentées dans un `.env.example`

---

## PERFORMANCE, SEO, ACCESSIBILITÉ

- **Mobile-first** (la majorité des clients viendront du mobile en Afrique de l'Ouest) : optimiser pour connexions lentes (images WebP/AVIF, lazy loading, `next/image`, polices optimisées, bundle léger). Cible Lighthouse ≥ 95 partout.
- **SEO local** : balises title/meta uniques, Open Graph, données structurées JSON-LD (HairSalon / BeautySalon, horaires, adresse, avis), sitemap.xml, robots.txt, mots-clés « salon de coiffure Dapaong », « manucure pédicure Dapaong », « coiffure homme/femme/enfant Dapaong ».
- **Accessibilité WCAG AA** : contrastes vérifiés (or sur noir), navigation clavier, labels ARIA, focus visibles.
- **Analytics** respectueux (Plausible ou GA4) + suivi des conversions de réservation.
- **Pixel Meta** prévu (publicité Facebook/Instagram).

---

## CONTENU À RÉDIGER

Rédige tous les textes en français, ton chic, chaleureux, rassurant et professionnel : titres hero, sous-titres, descriptions, FAQ, avis exemples, mentions légales, meta descriptions. Évite le jargon et les clichés.

---

## LIVRABLES ATTENDUS

1. Arborescence complète du projet.
2. Code complet, propre, commenté et responsive (320px → 1920px).
3. Système de design centralisé (tokens couleurs, typographie, espacements dans `tailwind.config`).
4. Données seed (services, prix FCFA, horaires, équipe) modifiables facilement.
5. Schéma de base de données et API de réservation (gestion des conflits de créneaux).
6. README : installation, configuration, déploiement, comment modifier contenus et prix.
7. Checklist de qualité finale (tests mobile, SEO, accessibilité, formulaire de réservation).

---

## CONTRAINTES DE QUALITÉ

- Aucun design générique ou « template » : chaque section doit sembler sur mesure et luxueuse.
- Cohérence stricte de la palette black & gold et des espacements (grille de 8px).
- Beaucoup d'espace négatif, hiérarchie typographique forte.
- Tout doit fonctionner parfaitement sur mobile avant le desktop.

**Commence par me proposer l'arborescence et le design system, puis construis section par section en validant avec moi à chaque étape.**

---

# Conseils pour tirer le maximum de ce prompt

1. **Procède par étapes.** Ne demande pas tout d'un coup : design system + loader + hero, puis services + à propos, puis sections secondaires, puis réservation, puis back-office. À chaque étape, demande d'ajouter les animations décrites dans le bloc « Animations par section ».
2. **Prépare tes contenus réels** : photos du salon et des coiffures (indispensable pour le rendu premium), logo, prix en FCFA, horaires, adresse exacte, numéro WhatsApp, noms de l'équipe.
3. **Les vraies photos font 70 % du rendu.** Organise un shooting pro (portraits, mains, outils, avant/après) et quelques vidéos verticales de 10 s (coupe, brushing, vernis).
4. **Priorise WhatsApp.** Au Togo, c'est le canal n°1 : bouton flottant et confirmation de réservation par WhatsApp feront gagner énormément de réservations.
5. **Pense Mobile Money.** Un acompte via T-Money/Flooz réduit les rendez-vous manqués.
6. **Garde le site fluide sur mobile.** Un site magnifique mais lent perd des réservations : respecte les garde-fous de performance.
