const projects = [
  {
    slug: 'maiselio', title: 'Maiselio', liveUrl: 'https://maiselio.ca/', image: '/projects/maiselio.png', featured: true,
    stack: ['Astro', 'TypeScript', 'Cloudflare'], category: ['Plateforme éditoriale', 'Editorial platform'],
    summary: ['Un point de départ clair pour les projets de maison. Des services, des guides et une navigation locale réunis dans une même expérience.', 'A clear starting point for home projects. Services, guides and local navigation brought together in one experience.'],
    role: ['Conception du produit, interface et développement du site.', 'Product concept, interface design and site development.'],
    challenge: ['Transformer un vaste catalogue de services résidentiels en un parcours compréhensible. Une personne doit pouvoir partir de son besoin, préciser son territoire et trouver les informations utiles sans se perdre dans une liste de pages.', 'Turn a broad catalogue of home services into a clear journey. Visitors need to start with their problem, choose their area and find useful information without getting lost in a list of pages.'],
    implementation: [['Recherche de services avec suggestions et organisation par catégories.', 'Pages de services et déclinaisons territoriales alimentées par un modèle de contenu structuré.', 'Guides résidentiels et appels à l’action pour poursuivre une demande auprès d’un partenaire.'], ['Service search with suggestions and category-based navigation.', 'Service pages and geographic variants powered by structured content.', 'Home-improvement guides and calls to action that continue a request with a partner.']],
    tradeoffs: ['Astro permet de privilégier les pages légères et le contenu lisible. Le site oriente et informe : il ne gère ni réservation d’entrepreneurs ni devis dans un espace client.', 'Astro keeps the experience focused on lightweight, readable pages. The site guides and informs; it does not manage contractor bookings or quotes in a customer dashboard.'],
  },
  {
    slug: 'jour-a-nous', title: 'Jour à Nous', liveUrl: 'https://jouranous.com/', image: '/projects/jouranous.png', featured: true,
    stack: ['Next.js', 'React', 'Supabase', 'Stripe'], category: ['Application web', 'Web application'],
    summary: ['Un site de mariage à personnaliser, des invitations à organiser et des souvenirs à partager. Une expérience pensée pour les couples et leurs invités.', 'A wedding website to make your own, invitations to organise and memories to share. An experience designed for couples and their guests.'],
    role: ['Conception des parcours, développement de l’application et intégration des services.', 'User journey design, application development and service integration.'],
    challenge: ['Donner aux couples la liberté de créer un site à leur image sans leur demander de maîtriser un outil de design. Relier cette présentation publique à des fonctions privées : édition, réponses des invités et gestion des souvenirs.', 'Give couples the freedom to create a personal website without learning a design tool. Connect the public presentation to private workflows: editing, guest responses and shared memories.'],
    implementation: [['Éditeur et cinq directions visuelles pour personnaliser le site de mariage.', 'Gestion des invitations, des réponses RSVP et des choix de repas.', 'Collecte et modération des photos et vidéos, avec intégration du paiement pour la publication.'], ['An editor and five visual themes for personalising the wedding website.', 'Invitation management, RSVP responses and meal choices.', 'Photo and video collection and moderation, with payment integration for publishing.']],
    tradeoffs: ['Des thèmes structurés offrent une personnalisation encadrée et un rendu cohérent sur mobile. Les parcours publics et privés restent distincts ; les droits d’accès et les données demandent autant de soin que l’apparence.', 'Structured themes balance personalisation with consistent mobile layouts. Public and private journeys remain separate; access permissions and data handling matter as much as visual design.'],
  },
  {
    slug: 'inspectoquebec', title: 'InspectoQuébec', liveUrl: 'https://inspectoquebec.ca/', image: '/projects/inspecto.png', featured: true,
    stack: ['Python', 'Jinja', 'Cloudflare'], category: ['Information locale', 'Local information'],
    summary: ['Rendre l’inspection de bâtiment plus compréhensible, avec des guides locaux et une lecture claire des points à vérifier.', 'Make building inspections easier to understand through local guides and clearly organised advice.'],
    role: ['Structure éditoriale, interface et génération du site.', 'Editorial structure, interface and site generation.'],
    challenge: ['Présenter un sujet technique sans donner l’impression d’un simple catalogue de villes. Relier les questions d’un propriétaire aux informations pertinentes pour sa localité.', 'Present a technical subject without creating a bare directory of cities. Connect a homeowner’s questions with information relevant to their area.'],
    implementation: [['Gabarit éditorial enrichi avec pages régionales et municipales.', 'Contenus structurés, images locales et ajustements éditoriaux par page.', 'Parcours de lecture vers la préparation d’une demande d’inspection.'], ['An enriched editorial template with regional and municipal pages.', 'Structured content, local imagery and page-specific editorial adjustments.', 'A reading journey that helps visitors prepare an inspection request.']],
    tradeoffs: ['Un gabarit partagé facilite la maintenance, mais ne remplace pas le travail éditorial local. Les prix sont des repères à contextualiser, pas une promesse de devis. Le site n’est pas une entreprise d’inspection.', 'A shared template makes maintenance easier, but does not replace local editorial work. Pricing needs context and is not a quote. The site is not an inspection company.'],
  },
  {
    slug: 'experts-lavage', title: 'Experts Lavage', liveUrl: 'https://expertslavage.ca/', image: '/projects/lavage.png', featured: true,
    stack: ['Python', 'Jinja', 'Cloudflare'], category: ['Expérience de service', 'Service experience'],
    summary: ['Trouver la bonne approche de nettoyage selon la surface, plutôt que proposer la même réponse à tous les projets.', 'Find the right cleaning approach for each surface, instead of giving every project the same answer.'],
    role: ['Direction visuelle, parcours de service et intégration du contenu.', 'Visual direction, service journeys and content integration.'],
    challenge: ['Aider le visiteur à distinguer les surfaces et les méthodes de nettoyage. Expliquer suffisamment pour orienter la demande, tout en gardant un appel à l’action facile à trouver.', 'Help visitors distinguish between surfaces and cleaning methods. Explain enough to guide a request while keeping the next step easy to find.'],
    implementation: [['Présentation des services par surface et méthode.', 'Guides pratiques reliés aux pages locales.', 'Gabarit home-care et liens de demande intégrés au parcours de lecture.'], ['Services organised by surface and method.', 'Practical guides connected to local pages.', 'A home-care template with request links integrated into the reading journey.']],
    tradeoffs: ['L’organisation par besoin rend le contenu plus utile qu’une simple grille de services. Le site prépare une demande sans simuler une disponibilité ou un prix final.', 'Organising content around needs is more useful than a simple service grid. The site prepares a request without simulating availability or a final price.'],
  },
  {
    slug: 'prix-couvreur', title: 'Prix Couvreur', liveUrl: 'https://prix-couvreur.ca/', image: '/projects/couvreur.png', featured: false,
    stack: ['Python', 'Jinja', 'Cloudflare'], category: ['Système éditorial', 'Editorial system'],
    summary: ['Un guide de toiture structuré pour comparer les options et préparer un projet avec davantage de contexte.', 'A structured roofing guide for comparing options and preparing a project with more context.'],
    role: ['Évolution du gabarit, organisation du contenu et publication.', 'Template evolution, content organisation and publishing.'],
    challenge: ['Faire évoluer un site existant sans confondre volume de pages et qualité de l’expérience. La toiture demande des explications sur les matériaux, le contexte du bâtiment et les limites des estimations.', 'Evolve an existing site without confusing page count with experience quality. Roofing content needs to explain materials, building context and the limits of estimates.'],
    implementation: [['Gabarit roofing-fieldbook consacré au sujet de la toiture.', 'Guides municipaux et navigation régionale.', 'Contenus locaux et conseils éditoriaux intégrés au système de génération.'], ['A roofing-fieldbook template dedicated to roofing.', 'Municipal guides and regional navigation.', 'Local content and editorial guidance integrated into the generation system.']],
    tradeoffs: ['Une famille de templates dédiée permet une identité plus précise, au prix d’une maintenance visuelle supplémentaire. La performance dans les résultats de recherche doit être mesurée dans le temps ; elle n’est pas présentée ici comme un résultat acquis.', 'A dedicated template family gives the site a clearer identity, with additional visual maintenance. Search performance needs to be measured over time; it is not presented here as an established outcome.'],
  },
  {
    slug: 'prix-beton-coffrage', title: 'Prix Béton — Coffrage', liveUrl: 'https://prix-beton.ca/coffrage/', image: '/projects/beton.png', featured: false,
    stack: ['Python', 'Jinja', 'HTML / CSS'], category: ['Architecture de contenu', 'Content architecture'],
    summary: ['Un espace consacré au coffrage, relié aux guides de béton et aux besoins locaux sans multiplier les impasses.', 'A dedicated formwork section connected to concrete guides and local needs without creating navigation dead ends.'],
    role: ['Structure du cluster, intégration visuelle et maillage interne.', 'Topic-cluster structure, visual integration and internal linking.'],
    challenge: ['Ajouter un sujet spécialisé à un site existant sans empiler des cartes de villes. Distinguer l’entrée thématique, les sujets associés et les pages locales réellement disponibles.', 'Add a specialist topic to an existing site without piling up city cards. Distinguish the topic hub, related subjects and local pages that are actually available.'],
    implementation: [['Hub consacré au coffrage et pages thématiques associées.', 'Liens depuis les pages du site principal vers le contenu spécialisé.', 'Navigation entre contexte provincial et déclinaisons locales.'], ['A formwork hub with related topic pages.', 'Links from the main site into specialist content.', 'Navigation between province-wide context and local variants.']],
    tradeoffs: ['Le cluster enrichit une architecture existante plutôt que de devenir un site indépendant. La cohérence des liens et la pertinence des pages locales comptent davantage que le nombre de déclinaisons.', 'The cluster extends an existing architecture rather than becoming a separate site. Consistent links and relevant local pages matter more than the number of variants.'],
  },
];
export function getProjects(locale = 'fr') {
  const i = locale === 'en' ? 1 : 0;
  return projects.map(p => ({ ...p, ...Object.fromEntries(['category','summary','role','challenge','implementation','tradeoffs'].map(k=>[k,p[k][i]])) }));
}
export function getProject(slug, locale) { return getProjects(locale).find(p=>p.slug === slug); }
