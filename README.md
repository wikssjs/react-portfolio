# James Bell — Portfolio

Portfolio FR/EN en Next.js Pages Router : accueil, six études de cas, présentation, contact direct et CV. Le design utilise CSS 3D progressive ; aucun service tiers n'est nécessaire à l'exécution.

## Démarrer

Node.js 24 et npm. Installer les dépendances de développement pour compiler (polices et outils inclus).

```sh
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Français : / ; anglais : /en. Contenu pré-rendu, navigation Next.js. Pas d'export HTML autonome : les redirections, robots et sitemap nécessitent Next.js.

## Vérifier

```sh
npm run lint
npm test
npm run build
npm run test:e2e
npm audit
```

Playwright nécessite Chromium : `npm exec -- playwright install chromium`. Sous Linux minimal, installer ses bibliothèques système selon le diagnostic Playwright. Une installation Chromium existante peut être sélectionnée via `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

Pour les tests sur production : compiler, arrêter tout serveur de développement sur le port 3100, puis `E2E_PRODUCTION=1 npm run test:e2e`. La configuration lance elle-même le serveur. Les variables de domaine doivent être identiques au build et au test.

## Déployer

Aucune clé API, base de données, ni secret requis. Aucun déploiement n'est exécuté automatiquement par ce projet.

1. Choisir le domaine et l'hébergeur.
2. Définir `NEXT_PUBLIC_SITE_URL` sur l'origine HTTPS réelle, sans chemin, avant de compiler. Voir .env.example. Ne pas utiliser le domaine de démonstration des tests.
3. Vercel : importer ce dépôt, preset Next.js, Node 24, installation `npm ci`, build `npm run build`. Configurer le domaine dans Vercel. Pour un serveur Node : mêmes étapes, puis `npm start` derrière un proxy HTTPS.
4. Vérifier /robots.txt, /sitemap.xml, les canoniques, le CV et le contact sur le domaine final.

Sans variable, le portfolio est volontairement en **noindex** : aucun domaine inventé, robots interdit le crawl et sitemap retourne 404. Avec une origine, le sitemap expose les 14 pages FR/EN et les canoniques utilisent cette origine. Un changement de domaine exige une nouvelle compilation. Laisser la variable vide pour les environnements de prévisualisation, même chez l'hébergeur.

## Modifier

- `content/profile.mjs` : coordonnées, présentation, liens CV.
- `content/projects.mjs` : projets et études de cas dans les deux langues.
- `content/copy.mjs` : libellés et textes communs.
- `styles/Portfolio.module.css`, `styles/CaseStudy.module.css` : design.
- `public/projects/` : captures des sites publics (1440 × 1000).
- `public/James_Bell.pdf` : CV français actuel. `public/James-cv-2025.pdf` conserve une copie identique pour les anciens liens. `public/james-cv-2025-EN.pdf` : CV anglais inchangé. Respecter la casse.
- `public/social-card.svg` : source de la carte de partage ; réexporter le PNG 1200 × 630 après modification.

Les anciennes routes /web, /android, /apropos et /contact redirigent côté serveur vers les sections correspondantes. Aucun formulaire ne simule un envoi : le bouton de contact ouvre le logiciel de messagerie.

## Archives

Le dossier `component/` contient les anciens composants, qui ne sont plus importés par les routes actives. Les anciens médias de projets restent présents pour éviter une suppression non demandée. Les installateurs Windows et les anciens fichiers SEO ont été retirés de public et conservés dans `local-archive/legacy-public/` (ignoré par Git), ainsi que dans l'historique Git. Ils ne doivent pas être réintroduits en production.

La refonte n'utilise ni CDN Superdesign ni scripts d'analytics. Les polices sont servies localement.
