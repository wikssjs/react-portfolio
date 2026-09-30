# Portfolio James Bell — direction 2080

## Objectif confirmé

Attirer les recruteurs avec un portfolio personnel distinctif, futuriste et crédible. Montrer les produits réalisés, le rôle de James et ses compétences techniques. L'effet visuel doit donner envie d'explorer sans masquer les projets, le CV ou le contact.

Cette spécification concerne la maquette visuelle. Elle n'autorise pas encore la réécriture ni le déploiement du site. Le dépôt de travail est `/home/bellj/portfolio-2080`, indépendant des sites présentés.

## Sélection confirmée

Une sélection commune, sans séparation Android/Web :

1. Maiselio — projet principal ; fonctionnalités et rôle à vérifier dans les sources avant rédaction détaillée.
2. Jour à Nous — projet principal ; personnalisation, invitations, RSVP, médias et paiement.
3. InspectoQuébec — projet principal ; organisation éditoriale et navigation locale/régionale.
4. Experts Lavage — projet principal ; parcours par surface et guides. Sources locales examinées ; rendu public encore à vérifier.
5. Prix Couvreur — réalisation complémentaire ; présentation pédagogique et identité dédiée.
6. Prix Béton / Coffrage — réalisation complémentaire ; architecture d'un ensemble de guides et articulation avec les pages locales.

Ne pas présenter AmazeMart, Bug Tracker, les anciennes applications Android, Prix Garage ou Empire SEO comme projets autonomes. Ne supprimer aucun de leurs dépôts.

## Approches envisagées

- **Atelier numérique sculptural — recommandé :** une pièce 3D expressive dans le premier écran, puis une présentation éditoriale des produits. Équilibre entre singularité et lecture rapide.
- **Interface de cockpit :** panneaux, coordonnées et commandes partout. Plus spectaculaire, mais risque de distraire du travail présenté.
- **Portfolio éditorial minimaliste :** excellent pour la lisibilité, mais insuffisant pour la demande explicite de design futuriste.

La première approche est une proposition à valider, pas une préférence déjà exprimée par l'utilisateur.

## Direction visuelle proposée

Fond graphite très sombre, texte blanc cassé, accents vert électrique et surfaces métalliques argentées. Aucun dégradé violet/bleu systématique. Grandes lettres sans empattement, annotations techniques discrètes en monospace, beaucoup d'espace négatif.

Une sculpture abstraite évoquant des interfaces assemblées occupe une partie du premier écran. Elle n'est ni un robot, ni un avatar inventé. Le nom, le métier et les actions restent lisibles immédiatement.

Mouvement : rotation lente et légère réaction au pointeur ; révélations mesurées au défilement. Aucun écran d'introduction bloquant, son automatique, curseur obligatoire ou défilement détourné. Prévoir un rendu fixe en réduction des animations et sur les appareils où la 3D serait trop coûteuse.

## Structure de l'accueil

1. Navigation légère : James Bell, Projets, Approche, Contact, CV, FR/EN.
2. Premier écran : nom, « Développeur web full-stack », proposition courte et sculpture. Actions « Voir mes projets » et « Mon CV ».
3. Projets sélectionnés : Maiselio et Jour à Nous avec davantage de place ; InspectoQuébec et Experts Lavage ensuite. Captures réelles dans des compositions distinctes. Éviter six cartes clonées.
4. Réalisations complémentaires : Prix Couvreur et Coffrage, format plus compact.
5. Approche et compétences : compétences rattachées à des réalisations concrètes, sans jauges subjectives ni liste interminable de logos.
6. Contact et pied de page : accès direct à GitHub, LinkedIn et contact vérifié.

Chaque projet montre son objectif, le rôle personnel, deux éléments réalisés et un accès à la démonstration. Des études de cas détaillées pourront être conçues après validation de l'accueil ; elles ne sont pas à générer toutes dans cette première passe.

## Contenu et preuves

- Français pour la première maquette ; conserver la possibilité FR/EN présente dans le dépôt.
- Ne pas inventer clients, avis, récompenses, métriques de conversion, chiffres de revenus ou nombre d'utilisateurs.
- Vérifier les fonctionnalités de Maiselio avant de les attribuer au projet.
- Ne pas présenter des variantes de templates comme six applications métier indépendantes.
- Ne pas publier de données privées issues des rapports d'affiliation ou de la négociation d'emploi.
- Le dépôt contient des coordonnées manifestement génériques : ne pas les reprendre sans vérification.
- Utiliser de vraies captures pour les projets ; toute illustration conceptuelle doit être identifiable comme telle.

## Périmètre technique et validation

État actuel : Next.js Pages Router, React, CSS Modules, Bootstrap et animations AOS. La maquette ne décide pas à elle seule d'une migration de framework.

Superdesign nécessite une analyse locale en six fichiers avant génération. Le lancement fonctionne avec `env -u npm_config_package npx --yes @superdesign/cli@latest` : la variable héritée de Codex perturbait la résolution de la commande. Ne pas modifier la configuration npm globale.

Pour la maquette : examiner desktop et mobile, hiérarchie du premier écran, lisibilité, accès aux six projets et cohérence des contenus. Distinguer ce qui est visible dans la maquette de ce qui sera réellement interactif dans l'implémentation.

Pour l'implémentation ultérieure : valider navigation clavier, réduction des animations, liens, formulaire éventuel, CV, absence de débordement mobile et chargement progressif de la 3D. Aucun déploiement dans cette phase.

## Critère de décision

La maquette doit permettre à un recruteur de comprendre immédiatement le métier de James et d'ouvrir rapidement ses meilleures réalisations, tout en ayant une identité visuelle nettement plus ambitieuse que l'ancien portfolio.

Statut : brief écrit soumis à validation ; aucune maquette Superdesign encore générée.
