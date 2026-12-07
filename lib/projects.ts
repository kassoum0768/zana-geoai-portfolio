
export type ProjectImage = {
  src?: string;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  subtitle: string;
  summary: string;
  context: string;
  objective: string;
  challenges: string[];
  methodology: {
    title: string;
    description: string;
  }[];
  technologies: string[];
  contributions: string[];
  facts: {
    label: string;
    value: string;
  }[];
  gallery: ProjectImage[];
};

export const projects: Project[] = [
  // ======================================================
  // 01 - CARBONLENS-SÉNÉGAL
  // ======================================================

  {
    slug: "carbonlens",
    number: "01",
    title: "CarbonLens-Sénégal",
    category: "GEOAI · TÉLÉDÉTECTION · MACHINE LEARNING",
    subtitle: "Forest Biomass & Carbon Intelligence",
    summary:
      "Approche multi-source d'estimation de la biomasse forestière et des stocks de carbone à partir des données d'inventaires terrain et des observations satellitaires.",

    context:
      "Le suivi des ressources forestières nécessite des informations spatiales permettant de caractériser la biomasse et les stocks de carbone à grande échelle. CarbonLens combine des observations de terrain et des images satellitaires pour développer des modèles de prédiction géospatiale.",

    objective:
      "Développer une approche d'intelligence artificielle géospatiale permettant d'estimer la biomasse aérienne et souterraine, puis de contribuer à la production de cartographies des stocks de carbone forestier.",

    challenges: [
      "Étendre l'information issue des inventaires forestiers à des territoires plus vastes.",
      "Combiner des sources satellitaires radar et optiques complémentaires.",
      "Identifier les variables les plus pertinentes pour l'estimation de la biomasse.",
      "Produire des informations cartographiques utiles au suivi des ressources forestières et aux dispositifs MRV.",
    ],

    methodology: [
      {
        title: "Inventaires forestiers",
        description:
          "Préparation et exploitation de données d'inventaires forestiers géoréférencées servant de références pour la modélisation.",
      },
      {
        title: "Collecte satellitaire",
        description:
          "Exploitation de plus de 500 images Sentinel-1 et Sentinel-2 à travers Google Earth Engine.",
      },
      {
        title: "Extraction des variables",
        description:
          "Prétraitement des observations, extraction des bandes spectrales, variables radar et indices de végétation tels que NDVI, EVI et SAVI.",
      },
      {
        title: "Modélisation Machine Learning",
        description:
          "Développement et comparaison de modèles Random Forest, ExtraTrees et XGBoost, avec optimisation des variables et des hyperparamètres.",
      },
      {
        title: "Validation",
        description:
          "Évaluation des modèles à l'aide de protocoles de validation croisée et de métriques telles que R², RMSE et MAE.",
      },
      {
        title: "Cartographie géospatiale",
        description:
          "Application des modèles retenus pour produire des cartes spatiales de biomasse et de stocks de carbone.",
      },
    ],

    technologies: [
      "Python",
      "Google Earth Engine",
      "Sentinel-1",
      "Sentinel-2",
      "Scikit-learn",
      "Random Forest",
      "ExtraTrees",
      "XGBoost",
      "Optuna",
      "QGIS",
    ],

    contributions: [
      "Production de cartographies nationales des stocks de carbone forestier pour la période 2024–2026.",
      "Développement d'une approche de modélisation multi-sources associant inventaires terrain et données satellitaires.",
      "Contribution à l'amélioration des outils d'observation et de suivi des ressources forestières.",
      "Valorisation scientifique des travaux dans le cadre de la publication CarbonLens-Sénégal à ITU Kaleidoscope 2026.",
    ],

    facts: [
      { label: "Images satellitaires", value: "500+" },
      { label: "Sites géoréférencés", value: "138" },
      { label: "Familles de modèles", value: "3" },
      { label: "Cartographies", value: "2024–2026" },
    ],

    // Galerie réservée à CarbonLens
    gallery: [
      {
        src: "/images/projects/carbonlens/Carte_carboneLens1.png",
        alt: "Carte de prédiction des stocks de carbone",
        caption: "Cartographie des stocks de carbone",
      },
      {
        src: "/images/projects/carbonlens/CarboneLens2.png",
        alt: "Carte de prédiction des stocks de carbone forestier",
        caption: "Cartographie des stocks de carbone forestier",
      },
      {
        src: "/images/projects/carbonlens/CarboneLen3.png",
        alt: "Carte de prédiction des stocks de carbone",
        caption: "Visualisation des résultats géospatiaux",
      },
    ],
  },

  // ======================================================
  // 02 - MINING INTELLIGENCE
  // ======================================================

  {
    slug: "mining-intelligence",
    number: "02",
    title: "Mining Intelligence",
    category: "GEOAI · COMPUTER VISION · DRONE",
    subtitle: "AI-Powered Mining Site Detection",
    summary:
      "Conception d'une approche de Deep Learning pour identifier et cartographier des zones d'exploitation minière à partir d'images aériennes acquises par drone.",

    context:
      "Les activités minières peuvent entraîner des transformations importantes des paysages. L'analyse d'images aériennes offre une possibilité de surveiller les changements et de repérer les emprises présentant des caractéristiques d'exploitation minière.",

    objective:
      "Développer un modèle de vision par ordinateur capable d'identifier des signatures visuelles d'activités minières dans les images drone et de produire des informations géospatiales exploitables.",

    challenges: [
      "Identifier les signatures visuelles des zones d'exploitation.",
      "Distinguer les surfaces excavées des autres éléments du paysage.",
      "Détecter et délimiter spatialement les zones d'intérêt.",
      "Transformer les prédictions du modèle en objets géographiques exploitables.",
    ],

    methodology: [
      {
        title: "Acquisition des images drone",
        description:
          "Collecte et organisation des images aériennes couvrant les zones à analyser.",
      },
      {
        title: "Prétraitement",
        description:
          "Préparation des images, organisation des données et constitution des échantillons d'apprentissage.",
      },
      {
        title: "Annotation",
        description:
          "Identification des zones pertinentes afin de constituer des données de référence pour l'apprentissage.",
      },
      {
        title: "Deep Learning",
        description:
          "Développement d'une approche de détection ou de segmentation avec des architectures de vision par ordinateur, notamment U-Net.",
      },
      {
        title: "Évaluation",
        description:
          "Analyse des performances de classification ou de segmentation à partir de données de validation.",
      },
      {
        title: "Analyse géospatiale",
        description:
          "Conversion des zones identifiées en informations cartographiques pour faciliter la surveillance et le suivi.",
      },
    ],

    technologies: [
      "Python",
      "PyTorch",
      "Deep Learning",
      "U-Net",
      "Computer Vision",
      "Drone Imagery",
      "QGIS",
      "Geospatial Analysis",
    ],

    contributions: [
      "Identification assistée par IA de zones présentant des signatures d'exploitation minière.",
      "Production de résultats visuels et géospatiaux pouvant faciliter les investigations.",
      "Possibilité de suivre les transformations des surfaces exploitées au cours du temps.",
      "Contribution potentielle aux dispositifs de surveillance environnementale.",
    ],

    facts: [
      { label: "Source d'imagerie", value: "Drone" },
      { label: "Approche", value: "Deep Learning" },
      { label: "Analyse", value: "Spatial" },
    ],

    // Aucun visuel sur cette page
    gallery: [],
  },

  // ======================================================
  // 03 - COCOA DISEASE AI
  // ======================================================

  {
    slug: "cocoa-disease",
    number: "03",
    title: "Cocoa Disease AI",
    category: "ARTIFICIAL INTELLIGENCE · COMPUTER VISION",
    subtitle: "AI for Smart Cocoa Agriculture",
    summary:
      "Développement d'un modèle de classification d'images pour la reconnaissance automatisée des principales pathologies du cacaoyer.",

    context:
      "L'identification des maladies du cacaoyer constitue un enjeu important pour le suivi phytosanitaire des plantations. La vision par ordinateur offre des possibilités d'assistance à l'analyse des symptômes visibles sur les images.",

    objective:
      "Concevoir et évaluer un modèle de Deep Learning capable de classifier les images du cacaoyer selon différentes catégories sanitaires.",

    challenges: [
      "Constituer et préparer un jeu d'images adapté à la classification.",
      "Distinguer les différentes catégories de symptômes.",
      "Comparer plusieurs architectures de Deep Learning.",
      "Évaluer la capacité du modèle à reconnaître les classes étudiées.",
    ],

    methodology: [
      {
        title: "Préparation des images",
        description:
          "Organisation et préparation des images destinées à l'apprentissage.",
      },
      {
        title: "Définition des classes",
        description:
          "Structuration des catégories Healthy, Black Pod et Witches' Broom.",
      },
      {
        title: "Apprentissage profond",
        description:
          "Expérimentation avec des architectures pré-entraînées, notamment VGG16 et ResNet50.",
      },
      {
        title: "Comparaison des modèles",
        description:
          "Analyse comparative des performances des architectures testées.",
      },
      {
        title: "Évaluation",
        description:
          "Mesure des performances de classification et analyse des prédictions.",
      },
    ],

    technologies: [
      "Python",
      "TensorFlow",
      "FastAI",
      "VGG16",
      "ResNet50",
      "Deep Learning",
      "Computer Vision",
    ],

    contributions: [
      "Développement d'une approche automatisée de reconnaissance de pathologies du cacaoyer.",
      "Comparaison de plusieurs architectures de Deep Learning.",
      "Précision de classification rapportée de 94 % dans les travaux.",
      "Potentiel d'assistance au suivi phytosanitaire et à la prise de décision agricole.",
    ],

    facts: [
      { label: "Classes étudiées", value: "3" },
      { label: "Performance rapportée", value: "94 %" },
      { label: "Approche", value: "Deep Learning" },
    ],

    // Aucun visuel sur cette page
    gallery: [],
  },

  // ======================================================
  // 04 - TOURISM AI ASSISTANT
  // ======================================================

  {
    slug: "tourism-ai",
    number: "04",
    title: "Tourism AI Assistant",
    category: "GENERATIVE AI · LARGE LANGUAGE MODELS · RAG",
    subtitle: "Intelligent Tourism Information Assistant",
    summary:
      "Conception d'un assistant conversationnel exploitant des documents touristiques pour faciliter la recherche et l'accès à l'information en Côte d'Ivoire.",

    context:
      "La disponibilité de nombreuses ressources documentaires sur les destinations touristiques peut rendre la recherche d'informations plus difficile. Les modèles de langage associés à la recherche documentaire permettent d'envisager une interaction conversationnelle avec ces ressources.",

    objective:
      "Concevoir un assistant conversationnel capable de rechercher des informations pertinentes dans une base documentaire et de produire des réponses contextualisées.",

    challenges: [
      "Structurer les ressources documentaires touristiques.",
      "Permettre une recherche sémantique dans les documents.",
      "Fournir au modèle de langage un contexte documentaire pertinent.",
      "Améliorer la pertinence et la traçabilité des réponses.",
    ],

    methodology: [
      {
        title: "Collecte documentaire",
        description:
          "Organisation des informations et ressources documentaires liées au tourisme en Côte d'Ivoire.",
      },
      {
        title: "Prétraitement",
        description:
          "Nettoyage, segmentation et préparation des documents.",
      },
      {
        title: "Indexation vectorielle",
        description:
          "Transformation des contenus en représentations vectorielles et organisation de l'index avec FAISS.",
      },
      {
        title: "Recherche augmentée",
        description:
          "Récupération des passages pertinents pour enrichir le contexte transmis au modèle de langage.",
      },
      {
        title: "Génération de réponses",
        description:
          "Production de réponses conversationnelles à partir du contexte documentaire récupéré.",
      },
    ],

    technologies: [
      "Python",
      "Large Language Models",
      "RAG",
      "FAISS",
      "Semantic Search",
      "Prompt Engineering",
    ],

    contributions: [
      "Conception d'une architecture combinant recherche documentaire et génération de langage.",
      "Exploration de l'utilisation de l'IA générative pour valoriser les ressources touristiques.",
      "Facilitation potentielle de l'accès conversationnel à l'information touristique.",
    ],

    facts: [
      { label: "Domaine", value: "Tourisme" },
      { label: "Architecture", value: "RAG" },
      { label: "Recherche", value: "FAISS" },
    ],

    // Aucun visuel sur cette page
    gallery: [],
  },
];
