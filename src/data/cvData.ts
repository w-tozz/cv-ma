export type LinkItem = {
  label: string
  value: string
  href: string
}

export type Metric = {
  value: string
  label: string
}

export type DetailBlock = {
  title: string
  text: string
}

export type TimelineItem = {
  title: string
  organization: string
  period: string
  location: string
  summary: string
  bullets: string[]
  tags: string[]
  details: DetailBlock[]
}

export type ProjectItem = {
  name: string
  type: string
  summary: string
  impact: string
  tags: string[]
  details: DetailBlock[]
  link?: LinkItem
}

export type SkillGroup = {
  title: string
  skills: string[]
}

export type ImageAsset = {
  src: string
  alt: string
  credit: string
}

const assets = {
  montreal:
    'https://harmonixus.com/wp-content/uploads/2026/04/montreal-city-core-2026-03-26-09-50-32-utc-scaled.jpg',
  collaboration:
    'https://harmonixus.com/wp-content/uploads/2026/04/elaboration-of-project-2026-03-20-02-02-11-utc-scaled.jpg',
  devices:
    'https://harmonixus.com/wp-content/uploads/2026/04/harmonixus-3-appareils.png',
  banner:
    'https://harmonixus.com/wp-content/uploads/2026/04/banniere-harmonixus.png',
}

export const cvData = {
  domain: 'cv-ma.itozzi.co',
  identity: {
    initials: 'MA',
    name: 'M. A. Itozzi',
    role: 'Architecture web, automatisation et IA appliquée',
    location: 'Québec, Canada',
    availability: 'Disponible pour projets, collaborations et mandats sélectifs',
    pitch:
      'Profil hybride entre produit, développement web, automatisation et intégration de systèmes. Ce CV interactif est structuré pour présenter rapidement la valeur, puis ouvrir les preuves, détails techniques et réalisations lorsque le recruteur veut creuser.',
  },
  links: [
    {
      label: 'GitHub',
      value: 'w-tozz',
      href: 'https://github.com/w-tozz',
    },
    {
      label: 'Site',
      value: 'itozzi.co',
      href: 'https://itozzi.co',
    },
    {
      label: 'CV',
      value: 'cv-ma.itozzi.co',
      href: 'https://cv-ma.itozzi.co',
    },
  ] satisfies LinkItem[],
  heroImage: {
    src: assets.montreal,
    alt: 'Vue urbaine de Montreal',
    credit: 'Image de contexte fournie dans la reference Harmonixus',
  } satisfies ImageAsset,
  sectionImages: {
    collaboration: {
      src: assets.collaboration,
      alt: 'Atelier de collaboration autour d un projet numerique',
      credit: 'Image institutionnelle Harmonixus',
    },
    devices: {
      src: assets.devices,
      alt: 'Interface numerique presentee sur trois appareils',
      credit: 'Illustration produit Harmonixus',
    },
    banner: {
      src: assets.banner,
      alt: 'Banniere institutionnelle Harmonixus',
      credit: 'Asset Harmonixus',
    },
  },
  metrics: [
    { value: 'Web', label: 'sites, plateformes et expériences interactives' },
    { value: 'IA', label: 'assistants, RAG, automatisation et outils internes' },
    { value: 'Ops', label: 'Docker, déploiement, intégration et maintenance' },
  ] satisfies Metric[],
  strengths: [
    'Transformer un besoin flou en interface claire, livrable et exploitable.',
    'Relier contenu, design, données et automatisations dans un même produit.',
    'Travailler vite sans perdre la structure: documentation, conteneurs, scripts, vérification.',
    'Penser mobile et desktop dès le départ, avec des interactions simples et utiles.',
  ],
  experience: [
    {
      title: 'Conception de produits web et experiences interactives',
      organization: 'Parcours à personnaliser',
      period: 'À compléter',
      location: 'Quebec / remote',
      summary:
        'Création de sites, interfaces et outils web orientés conversion, clarté opérationnelle et autonomie de gestion.',
      bullets: [
        'Structuration de parcours utilisateurs simples, rapides à lire et faciles à maintenir.',
        'Intégration de contenus, médias, formulaires, composants dynamiques et sections détaillées.',
        'Mise en place de bases techniques déployables avec React, Vite, Docker et Nginx.',
      ],
      tags: ['React', 'TypeScript', 'UX', 'Responsive', 'Docker'],
      details: [
        {
          title: 'Approche',
          text:
            'Partir du besoin métier, prioriser ce qui aide à décider, puis garder les détails accessibles dans des sous-sections au lieu de surcharger la première lecture.',
        },
        {
          title: 'Impact attendu',
          text:
            'Un recruteur ou client peut comprendre le positionnement en moins d’une minute, puis ouvrir les preuves, projets, outils et résultats pertinents.',
        },
      ],
    },
    {
      title: 'Automatisation, IA appliquée et outils internes',
      organization: 'Parcours à personnaliser',
      period: 'À compléter',
      location: 'Quebec / remote',
      summary:
        'Assemblage de workflows, assistants et intégrations pour accélérer la recherche, la production et les opérations.',
      bullets: [
        'Modélisation de flux entre données, documents, API et interfaces conversationnelles.',
        'Création de serveurs et connecteurs pour exposer des outils métier aux assistants IA.',
        'Documentation de l’usage, des limites et des procédures de déploiement.',
      ],
      tags: ['MCP', 'RAG', 'API', 'Automatisation', 'Documentation'],
      details: [
        {
          title: 'Exemples à renseigner',
          text:
            'Ajouter ici les projets exacts, les stacks, le contexte client, les gains de temps ou les résultats mesurables que tu veux rendre publics.',
        },
        {
          title: 'Angle recruteur',
          text:
            'Cette section est conçue pour montrer la capacité à relier IA, outils existants et opérations concrètes, sans tomber dans le discours abstrait.',
        },
      ],
    },
    {
      title: 'Deploiement, maintenance et systemes connectes',
      organization: 'Parcours à personnaliser',
      period: 'À compléter',
      location: 'Quebec / remote',
      summary:
        'Préparation d’applications conteneurisées, configuration de services web et intégrations avec des systèmes tiers.',
      bullets: [
        'Conteneurisation d’applications statiques ou services backend.',
        'Préparation de scripts de déploiement, fichiers compose et configurations reverse proxy.',
        'Vérification par build, lint, preview local et contrôles de base avant livraison.',
      ],
      tags: ['Docker', 'Nginx', 'Traefik', 'CI/CD', 'GitHub'],
      details: [
        {
          title: 'En production',
          text:
            'La version actuelle du CV est fournie avec Dockerfile, compose local et workflow GHCR pour être déployée dans un conteneur dédié.',
        },
        {
          title: 'À compléter',
          text:
            'Ajouter les environnements exacts, outils de monitoring, contraintes de sécurité et procédures de rollback que tu souhaites afficher.',
        },
      ],
    },
  ] satisfies TimelineItem[],
  projects: [
    {
      name: 'CV interactif conteneurisé',
      type: 'Site personnel',
      summary:
        'Interface CV rapide, responsive et détaillée, conçue pour être lue en mode scan ou explorée par sections.',
      impact:
        'Donne une présence professionnelle partageable sur un domaine dédié, sans dépendance à une plateforme de CV externe.',
      tags: ['React', 'Vite', 'Nginx', 'Docker', 'Responsive'],
      details: [
        {
          title: 'Fonctions incluses',
          text:
            'Recherche interne, bascule détaillée, impression optimisée, cartes de projets, timeline, compétences, liens et sections de contact.',
        },
        {
          title: 'Evolution',
          text:
            'Le contenu peut être enrichi sans changer l’architecture: modifier le fichier cvData.ts suffit pour la majorité des mises à jour.',
        },
      ],
      link: {
        label: 'Domaine cible',
        value: 'cv-ma.itozzi.co',
        href: 'https://cv-ma.itozzi.co',
      },
    },
    {
      name: 'Outils IA et connecteurs métier',
      type: 'Projet à documenter',
      summary:
        'Espace prévu pour présenter les assistants, serveurs MCP, intégrations API ou workflows d’automatisation pouvant être rendus publics.',
      impact:
        'Mettre en évidence les résultats concrets: temps gagné, erreurs réduites, nouveaux usages permis ou meilleur accès aux données.',
      tags: ['IA', 'MCP', 'API', 'RAG', 'Operations'],
      details: [
        {
          title: 'Preuves possibles',
          text:
            'Captures, schemas, liens de depots publics, demo video, description d architecture et limites de confidentialite.',
        },
        {
          title: 'Données à ajouter',
          text:
            'Nom du projet, contexte, rôle exact, stack, durée, livrables et indicateurs de succès.',
        },
      ],
    },
    {
      name: 'Sites et plateformes web',
      type: 'Portfolio à enrichir',
      summary:
        'Section conçue pour regrouper les sites, migrations, outils internes et expériences numériques les plus représentatives.',
      impact:
        'Permet de relier chaque réalisation à un besoin clair: vendre, informer, automatiser, gérer ou rendre un service plus accessible.',
      tags: ['Web', 'CMS', 'Migration', 'UX', 'Performance'],
      details: [
        {
          title: 'Presentation',
          text:
            'Chaque projet peut inclure le problème de départ, la solution, les choix techniques et les résultats observables.',
        },
        {
          title: 'Confidentialite',
          text:
            'Les projets privés peuvent rester anonymisés tout en montrant les responsabilités, méthodes et apprentissages.',
        },
      ],
    },
  ] satisfies ProjectItem[],
  skills: [
    {
      title: 'Produit & UX',
      skills: ['Architecture d’information', 'Parcours recruteur', 'Wireframes', 'Design responsive', 'Priorisation'],
    },
    {
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'Vite', 'CSS moderne', 'Accessibilité', 'Performance'],
    },
    {
      title: 'IA & automatisation',
      skills: ['RAG', 'MCP', 'Prompts système', 'Connecteurs API', 'Workflows', 'Documentation'],
    },
    {
      title: 'Ops & integration',
      skills: ['Docker', 'Nginx', 'GitHub Actions', 'Traefik', 'VPS', 'Reverse proxy'],
    },
  ] satisfies SkillGroup[],
  education: [
    'Formation, diplômes et certifications à compléter.',
    'Langues, niveaux et contextes d’usage à compléter.',
    'Prix, implications ou publications à compléter.',
  ],
  principles: [
    'Clarte avant effet de style.',
    'Détails disponibles, lecture principale rapide.',
    'Livrables testables, déployables et documentés.',
    'Design adapté au contexte plutôt que décoration gratuite.',
  ],
}
