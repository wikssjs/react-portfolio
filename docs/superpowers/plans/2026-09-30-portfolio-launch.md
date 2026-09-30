# Portfolio James Bell — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task after user review. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformer la maquette validée comme direction de travail en portfolio bilingue complet, vérifié et prêt à déployer, sans publication automatique.

**Architecture:** Conserver Next.js Pages Router, remplacer le rendu historique par des composants isolés et du contenu bilingue structuré. Pré-rendre l'accueil et six études de cas ; utiliser une vitrine de projets en CSS 3D progressive plutôt qu'un moteur WebGL obligatoire. Contact direct, sans base de données ni faux formulaire.

**Tech Stack:** Next.js 16.3.8 (version stable vérifiée dans npm au moment du plan), React compatible avec ce Next, CSS Modules, Node.js 24 local, Node test runner, Playwright. Versions exactes verrouillées dans package-lock.json lors de l'installation.

**Spec:** `docs/superpowers/specs/2026-09-30-portfolio-2080-design.md`, complétée par la demande explicite de l'utilisateur : terminer tous les éléments pour mise en ligne. La version visuelle courante est le draft Superdesign `0c484258-6bea-4db1-a492-a3baac1ede0c`, v4, intitulé « James Bell — Portfolio ».

## Global Constraints

- Ne jamais afficher « 2080 » : c'était une métaphore, pas un nom de marque.
- Exactement six projets : Maiselio, Jour à Nous, InspectoQuébec, Experts Lavage, Prix Couvreur, Prix Béton — Coffrage. Pas de catégories Android/Web ni d'anciens projets remis en avant.
- Maquette graphite/vert électrique comme référence, sans reproduire les anciennes dépendances CSS ni les composants Legacy du canvas.
- Aucun résultat commercial inventé, aucune donnée privée d'affiliation, aucun témoignage fictif. Les rôles et fonctionnalités doivent être reliés aux sources réellement examinées.
- Les fichiers sources des six sites ne sont jamais modifiés ; seuls leurs éléments publics et informations techniques nécessaires servent au portfolio.
- Aucun email masqué/example.invalid, numéro fictif, bouton factice, CV absent ou formulaire simulant un envoi dans la livraison.
- Français et anglais fonctionnels avec contenu éditorial dans les deux langues. Navigation clavier et réduction des animations prises en charge.
- Pas d'installation globale, de modification des tokens, de modification DNS, de push ou de déploiement dans cette phase.
- Travailler dans le clone séparé demandé `/home/bellj/portfolio-2080`. Ne pas créer un second clone inutile ; protéger le travail existant et ne pas écraser les fichiers de contexte Superdesign.

## Review Focus

- Accès direct et changement de langue depuis une étude de cas : conserver le même projet, sans erreur 404 ni mélange de langues. Test tâche 3.
- Absence de pointeur précis, JavaScript désactivé, mouvement réduit : projets et liens toujours accessibles. Tests tâche 2.
- PDF sensible à la casse ou lien non HTTP : les deux téléchargements CV et le contact fonctionnent réellement. Tests tâche 4.
- Hébergeur ou domaine différent : pas de canonique pointant silencieusement sur un domaine non configuré, ni d'anciens installateurs publics livrés. Tests tâche 5.
- Images indisponibles, écran 320px, titre long : mise en page stable, textes lisibles, pas de débordement. Tests tâches 2 et 3.

---

### Task 1: Contenu bilingue et base exécutable

**Files:** `content/profile.mjs`, `content/projects.mjs`, `content/copy.mjs`, `tests/content.test.mjs`, `package.json`, `package-lock.json`, `next.config.js`, `eslint.config.mjs`.

**Interfaces:** `locales = ['fr', 'en']`; `getProfile(locale)` retourne name, role, summary, education, email, github, linkedin, cvHref ; `getProjects(locale)` retourne six objets {slug,title,summary,role,stack,challenge,implementation,tradeoffs,liveUrl,image,featured} ; `getProject(slug,locale)` retourne l'objet ou undefined. `getCopy(locale)` fournit tous les libellés d'interface.

- [ ] Examiner les sources locales des six projets et établir une note factuelle par projet, sans extraire de secrets. Vérifier les PDF existants ; utiliser les noms exacts `/James-cv-2025.pdf` et `/james-cv-2025-EN.pdf` tant qu'aucun remplacement n'est fourni. Ne pas inventer l'historique d'emploi.
- [ ] Écrire `tests/content.test.mjs` : exactement six slugs uniques, six URLs HTTPS attendues, aucun ancien projet, aucun champ requis vide, les deux langues couvrent les mêmes slugs, les CV désignent deux fichiers existants. Exécuter `node --test tests/content.test.mjs` et constater l'échec avant implémentation.
- [ ] Créer les trois modules de contenu avec le contrat ci-dessus. Contact candidat `belljamesp@gmail.com` provenant du composant Contact historique ; ne pas utiliser l'autre adresse incohérente. Conserver toute confirmation utilisateur ultérieure.
- [ ] Mettre à niveau Next en conservant Pages Router, remplacer `@next/font` par le mécanisme actuel ou des polices locales, définir `dev`, `build`, `start`, `lint`, `test` et `test:e2e`. Ne retirer une dépendance historique qu'après suppression de ses imports actifs.
- [ ] Exécuter les tests de contenu et l'installation verrouillée. Enregistrer le résultat avant commit ; si l'identité Git reste absente, conserver les changements et demander une identité au moment du handoff, sans en inventer une.

### Task 2: Accueil et vitrine de projets en relief

**Files:** `pages/index.jsx`, `pages/_app.jsx`, `pages/_document.jsx`, `components/portfolio/SiteShell.jsx`, `components/portfolio/ProjectShowcase.jsx`, `components/portfolio/HomeSections.jsx`, `styles/globals.css`, `styles/Portfolio.module.css`, `public/projects/*`, `tests/portfolio.spec.js`, `playwright.config.js`.

**Interfaces:** `SiteShell({locale,title,description,children})` gère navigation, pied de page, SEO et sélecteur de langue ; `ProjectShowcase({projects,locale})` affiche les vrais projets dans des panneaux CSS 3D et fournit des liens HTML ordinaires vers leurs études de cas. Aucun lien ne dépend d'un événement pointeur.

- [ ] Écrire un test navigateur FR : titre personnel visible, six liens projets, navigation vers Projets/Approche/Contact, aucun texte 2080, AmazeMart ou Bug Tracker. Lancer le test et constater l'échec sur l'ancien rendu.
- [ ] Intégrer la composition de la maquette avec CSS Modules, sans Tailwind CDN, scripts tiers d'icônes ni dépendance au stockage Superdesign en production. Copier les captures publiques sélectionnées dans `public/projects/` ; conserver dimensions et textes alternatifs.
- [ ] Remplacer la sculpture décorative par la vitrine CSS 3D des captures Maiselio/Jour à Nous. Limiter le tilt aux pointeurs précis, neutraliser l'animation avec `prefers-reduced-motion`, conserver des liens focalisables et un rendu statique utilisable sans JavaScript.
- [ ] Construire les sections projets, présentation, approche et contact. Les compétences doivent être illustrées par des projets, sans barres de pourcentage. Menu mobile avec bouton, état aria-expanded, fermeture par Échap et gestion du focus.
- [ ] Tester 320/390/768/1440px, navigation clavier, reduced-motion et JavaScript désactivé ; vérifier les quatre images principales et absence de débordement horizontal. Enregistrer captures de contrôle.

### Task 3: Six études de cas et navigation bilingue

**Files:** `pages/projets/[slug].jsx`, `components/portfolio/CaseStudy.jsx`, `styles/CaseStudy.module.css`, `content/projects.mjs`, `tests/portfolio.spec.js`.

**Interfaces:** `getStaticPaths` expose les six slugs pour fr/en ; `getStaticProps` sélectionne la locale et appelle `getProject`. Chaque page a un titre, le problème, le rôle personnel, la réalisation, les choix techniques, les limites et le lien réel du site.

- [ ] Ajouter les tests : les douze URLs locales répondent, chaque page a un seul h1, aucun contenu vide, la langue peut changer sans changer de projet ; un slug inconnu affiche une 404.
- [ ] Définir une mise en page d'étude de cas cohérente avec l'accueil et la faire valider visuellement dans le même canvas si la présentation diverge substantiellement. Ne pas générer six variantes payantes : un gabarit commun suffit.
- [ ] Implémenter le gabarit et les contenus factuels fr/en, sans exposer le code privé des projets. Les limites sont honnêtes : un site éditorial reste un site éditorial, pas une application de réservation inventée.
- [ ] Vérifier les liens retour/projet suivant, images à largeur mobile et titre long ; exécuter les tests avant commit.

### Task 4: CV, coordonnées et liens réellement utilisables

**Files:** `content/profile.mjs`, `components/portfolio/SiteShell.jsx`, `components/portfolio/HomeSections.jsx`, `tests/portfolio.spec.js`.

**Interfaces:** tous les CTA contact sont des liens mailto vers `profile.email` ou le LinkedIn vérifié ; tous les CTA CV pointent sur `profile.cvHref`. Aucun endpoint de formulaire n'est nécessaire.

- [ ] Ajouter les tests : liens mailto cohérents, deux CV HTTP 200 avec signature PDF, GitHub wikssjs et LinkedIn personnel exacts, aucune ancre #cv sans cible.
- [ ] Raccorder chaque bouton, retirer le formulaire simulé de toutes les routes actives. Pour `/contact` et `/apropos`, conserver une redirection fonctionnelle vers les sections ; réorienter `/web` et `/android` vers la nouvelle sélection sans ressortir les projets retirés.
- [ ] Compléter la présentation à partir de preuves existantes ; ne pas afficher une disponibilité ou une ancienneté non confirmée. Signaler que les CV livrés sont ceux déjà présents, sans prétendre les avoir actualisés.
- [ ] Exécuter les tests des liens et tester les téléchargements manuellement dans le navigateur.

### Task 5: Référencement et préparation au déploiement

**Files:** `lib/site-url.mjs`, `pages/sitemap.xml.jsx`, `pages/robots.txt.jsx`, `pages/404.jsx`, `next.config.js`, `README.md`, `.env.example`, `tests/deployment.test.mjs`, `public/*` (inventaire ciblé).

**Interfaces:** `getSiteUrl()` valide `NEXT_PUBLIC_SITE_URL` comme origine HTTPS en production. En local sans domaine confirmé, omettre les URLs absolues SEO et empêcher l'indexation de la prévisualisation ; ne pas inventer un domaine actif. Le build publie uniquement les assets utiles.

- [ ] Écrire les tests pour origine manquante/invalide, canonique/alternates fr/en, sitemap des routes réelles, 404 et absence d'installateurs .exe/.msi dans les assets publiés.
- [ ] Ajouter métadonnées par page, balises Open Graph, favicon, titres descriptifs, robots/sitemap cohérents avec le domaine configuré. Pas d'Analytics tiers ajouté par défaut.
- [ ] Inventorier les fichiers `public` ; déplacer les installateurs identifiés hors du répertoire publié dans une archive locale ignorée, sans effacement irréversible. Rapporter les chemins déplacés. Ne pas supprimer arbitrairement les archives de projets.
- [ ] Documenter `npm ci`, `npm run dev`, `npm run build`, `npm start`, la variable de domaine, la mise en ligne Vercel/Node et la mise à jour des contenus/captures/CV. Indiquer qu'aucun secret n'est requis pour ce portfolio.
- [ ] Vérifier les métadonnées et la réponse des routes sur le serveur de production local, pas uniquement en développement.

### Task 6: Vérification finale et livraison

**Files:** `docs/launch-checklist.md`, éventuelles corrections ciblées dans les fichiers des tâches précédentes.

**Interfaces:** `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e` constituent les commandes de livraison ; aucun succès n'est annoncé sans sortie récente.

- [ ] Exécuter les quatre commandes, examiner les erreurs et corriger leurs causes. Contrôler les dépendances et traiter les vulnérabilités de production pertinentes sans upgrade forcé aveugle.
- [ ] Faire une revue indépendante du diff final et traiter les problèmes concrets, surtout liens, contenu inventé, accessibilité et exposition involontaire d'assets.
- [ ] Examiner accueil/étude de cas desktop et mobile, focus clavier, menu, reduced-motion, absence d'erreur console et chargement des images. Documenter les limites non mesurées ; ne pas inventer de scores Lighthouse.
- [ ] Livrer une prévisualisation locale accessible, le dossier exact, les commandes et une checklist distinguant « implémenté », « testé » et « nécessite le domaine/hébergeur ». Ne pas annoncer « en ligne » sans déploiement.

## Handoff

Plan préparé pour une exécution native dans cette session : les tâches partagent beaucoup de composants et n'ont pas besoin de plusieurs implémentations parallèles. Revue de ce plan par l'utilisateur avant modifications du code produit.
