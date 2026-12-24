# KCC · Korean Culture Club EMSI Casablanca

Site vitrine du Korean Culture Club de l'EMSI Casablanca (@kcc.emsi).
Connect, Learn, Share.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4, design tokens dancheong (rouge, bleu, or, hanji)
- GSAP + ScrollTrigger pour les animations au scroll
- Shader WebGL sur mesure en hero (courants rouge et bleu, logique taegeuk)
- Effets dans l'esprit Magic UI / Aceternity, implémentés à la main :
  marquee, spotlight cards, texte en dégradé animé, border beam, bento
- Icônes Lucide uniquement
- Art SVG coréen dessiné en code : taegeuk, hanok, dancheong, éventail

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

## Build production

```bash
npm run build
npm run start
```

## Export statique (optionnel)

```bash
KCC_STATIC_EXPORT=1 npm run build
```

Génère `out/`, déployable sur n'importe quel hébergeur statique.

## Sections

Hero shader, manifeste, six univers interactifs (K-pop, gastronomie,
langue, K-drama, jeux traditionnels, culture), événements (Korean Picnic
du 27 décembre 2026, cérémonie d'ouverture), galerie des couleurs de la
Corée, section sponsor avec formules sélectionnables et email pré-rempli,
appel à rejoindre le club.

## Contact

Instagram @kcc.emsi · kcc.emsi@gmail.com
