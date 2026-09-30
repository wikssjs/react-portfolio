# Provenance des études de cas

Contrôle du 30 septembre 2026. Sources consultées en lecture seule ; aucune donnée de clients, revenu d’affiliation ou secret n’est copié dans le portfolio. Les rôles décrivent les projets personnels présentés par James, sans inventer d’historique d’emploi.

| Projet | Sources examinées | Affirmations retenues |
| --- | --- | --- |
| Maiselio | Dépôt maiselio : package.json, src/pages/index.astro, src/pages/services/[service].astro, src/pages/services/[service]/[territory].astro | Astro, recherche de services, catégories, navigation territoriale, guides et orientation vers un partenaire. Pas de réservation ni d’espace de devis prétendu. |
| Jour à Nous | Dépôt wedding-platform, travail visual-foundation : package.json, src/modules/themes/catalog.ts, modules site-builder, rsvp, media, memories et parcours de paiement | Next/React, cinq thèmes, édition, invitations/RSVP/repas, collecte de souvenirs et paiement. Le README de cadrage est antérieur au site public ; les captures et modules actuels sont la référence. Aucun nombre de clients ni résultat financier revendiqué. |
| InspectoQuébec | empire-sites : sites/inspecto-quebec/config.json et famille de gabarits enrichis | Site éditorial local, régions/villes, contenu et images structurés. Pas une société d’inspection. |
| Experts Lavage | empire-sites : sites/experts-lavage/config.json, gabarit home-care et contenu de services/guides | Organisation par surfaces et méthodes, contenu local, appels à l’action. Aucun prix ferme ni disponibilité inventé. |
| Prix Couvreur | empire-sites : sites/prix-couvreur/config.json, gabarit roofing-fieldbook | Évolution d’un site éditorial, contexte local, gabarit dédié. Pas de promesse de classement SEO. |
| Prix Béton — Coffrage | empire-sites : sites/prix-beton/config.json, configuration content_clusters, pages publiques /coffrage/ | Cluster thématique intégré au site, sujets associés, navigation locale/provinciale. Pas de produit indépendant inventé. |

Les captures des six sites publics sont stockées dans public/projects, sans dépendance au stockage Superdesign. Les liens publics exacts sont contrôlés par tests/content.test.mjs. Ces notes documentent la provenance technique, pas une validation externe de performances ou d’activité commerciale.
