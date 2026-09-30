# Livraison du portfolio — 30 septembre 2026

## Implémenté

- Accueil graphite/vert électrique, vitrine CSS 3D avec deux vrais projets cliquables.
- Six études de cas, français et anglais, captures locales et contenu factuel.
- Présentation, approche, coordonnées, liens sociaux, contact mailto, CV dans les deux langues.
- Menu mobile, navigation clavier, focus visible, réduction des mouvements et liens sans JavaScript.
- Redirections des quatre anciennes routes ; page 404.
- SEO par page, hreflang, sitemap de 14 pages, robots, favicon et carte de partage.
- Polices locales, sans analytics ni scripts tiers en production.

## Vérifié

- 10 tests unitaires de contenu et de configuration SEO.
- 23 scénarios Playwright Chromium sur le serveur de production : FR/EN, liens, CV PDF, redirections, SEO, écrans 320/390/768/1440, images indisponibles, mouvement réduit, JavaScript désactivé.
- Deux compilations contrôlées : sans origine (noindex), puis avec origine HTTPS de test (canoniques et sitemap). Le build livré est revenu sans origine.
- Lint et compilation de production sans erreur.
- Audit npm : zéro vulnérabilité déclarée au moment du contrôle, après mises à jour compatibles.
- Revue indépendante du diff et des nouveaux fichiers : aucun défaut bloquant. Contrôles complémentaires de navigation sans JavaScript et sur pointeur tactile.
- Captures ordinateur/mobile contrôlées avec images chargées : aucun débordement horizontal et aucune erreur JavaScript relevée.
- Aucune modification des sources des sites présentés, aucun push ni déploiement.

## Avant publication

- Choisir l’hébergeur et confirmer le domaine. Définir NEXT_PUBLIC_SITE_URL avant de compiler. Ne pas copier l’origine example.org utilisée uniquement dans les tests.
- Confirmer que les deux CV 2025 et les coordonnées existantes sont toujours les documents à diffuser. Aucun CV n’a été réécrit.
- Identité Git configurée localement avec accord de l’utilisateur : James Bell, belljamesp@gmail.com. Fusion locale puis push vers main autorisés après vérification.
- Si la taille de publication pose problème, archiver les anciens médias de public/videos : ils ne sont plus chargés par la nouvelle interface, mais n’ont pas été supprimés sans demande de nettoyage.

## Limites annoncées

Pas de score Lighthouse inventé, de mesure SEO ou de résultat commercial revendiqué. Tests navigateur automatisés sur Chromium, pas une certification tous navigateurs ni une revue manuelle par lecteur d’écran. L’envoi réel d’un email dépend du logiciel de messagerie du visiteur. Aucun formulaire ne simule une confirmation d’envoi.

Détail mineur différé : lorsque JavaScript est désactivé, les liens du menu sont bien affichés et fonctionnels, mais le bouton Menu reste visible sans pouvoir être actionné.

Les installateurs Windows ainsi que les anciens robots, sitemap, manifest et browserconfig sont conservés dans local-archive/legacy-public (ignoré par Git). Leur historique Git est intact ; ils ne sont plus publiés.

## Décisions d’exécution

- Le plan de lancement approuvé complète l’ancienne spécification limitée à une maquette.
- Le clone séparé demandé sert d’isolation ; pas de deuxième copie de travail.
- Pas d’identité Git inventée : revue du diff local et des nouveaux fichiers, sans commit automatique.
- Conservation des anciens composants et médias non chargés, pour ne pas transformer une refonte en nettoyage destructif.
