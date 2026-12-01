import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LocalizedText,
  ProjectItem,
  SkillGroup,
  SpokenLanguage,
} from '../types';

export const profileConfig = {
  fullName: 'Mohamed Amine Bounja',
  cvName: 'BOUNJA MOHAMED AMINE',
  initials: 'MB',
  email: 'aminebounja2003@gmail.com',
  phone: '+212 607 811 295',
  location: {
    en: 'Fès, Morocco',
    fr: 'Fès, Maroc',
  } as LocalizedText,
  // Replace with your exact profile URLs before deploying
  linkedinUrl: '',
  githubUrl: '',
  school: 'ENSA Fès',
  graduationYear: '2027',
};

export const heroCopy = {
  availability: {
    en: 'Engineering Student · Open to Internships & Opportunities',
    fr: 'Élève Ingénieur · Ouvert aux stages et opportunités',
  },
  headlineRole: {
    all: {
      en: 'Software Engineer & AI Builder',
      fr: 'Ingénieur Logiciel & Intelligence Artificielle',
    },
    software: {
      en: 'Full-Stack Software Engineer',
      fr: 'Ingénieur Développement Full-Stack',
    },
    ai: {
      en: 'AI, Deep Learning & Computer Vision Engineer',
      fr: 'Ingénieur IA, Deep Learning & Computer Vision',
    },
  },
  bio: {
    all: {
      en: 'Software Engineering & Artificial Intelligence student at ENSA Fès. I design secure full-stack web architectures (Java/Spring Boot, React, TypeScript) and build production-ready AI systems—from RAG knowledge platforms to Graph Neural Networks and Computer Vision pipelines.',
      fr: 'Élève ingénieur en Génie Logiciel et Intelligence Artificielle à l’ENSA Fès. Je conçois des architectures web full-stack sécurisées (Java/Spring Boot, React, TypeScript) et des solutions d’IA appliquées — du RAG aux réseaux de neurones sur graphes et à la vision par ordinateur.',
    },
    software: {
      en: 'Focused on clean architecture, secure REST APIs with Java/Spring Boot and JWT, automated testing (JUnit, Mockito), and responsive React & TypeScript interfaces backed by PostgreSQL and MySQL.',
      fr: 'Spécialisé dans la conception d’applications web full-stack (Java/Spring Boot, React, TypeScript, PHP) et d’API REST sécurisées, avec une attention particulière portée à la qualité du code, aux tests et aux bonnes pratiques d’architecture.',
    },
    ai: {
      en: 'Focused on Machine Learning, Deep Learning, Computer Vision (YOLO, CNN, OpenCV), Graph Neural Networks (GraphSAGE), and Retrieval-Augmented Generation (RAG) integrated into real-world web platforms.',
      fr: 'Passionné par le Machine Learning, le Deep Learning et la vision par ordinateur. Expérience dans la conception de solutions intelligentes (RAG, détection d’objets, classification, détection de fraudes par graphes) et leur intégration applicative.',
    },
  },
};

export const experiences: ExperienceItem[] = [
  {
    id: 'holcim',
    track: 'both',
    role: {
      en: 'Software & AI Engineering Intern',
      fr: 'Stagiaire Ingénierie Logicielle & IA',
    },
    type: {
      en: 'Application Internship',
      fr: 'Stage d’application',
    },
    company: 'Holcim Maroc',
    location: {
      en: 'Morocco',
      fr: 'Maroc',
    },
    period: {
      en: 'Application Internship',
      fr: 'Stage d’application',
    },
    summary: {
      en: 'Designed and built an enterprise Knowledge Management Platform powered by an AI Retrieval-Augmented Generation (RAG) engine for semantic technical document retrieval.',
      fr: 'Conception et développement d’une plateforme de gestion des connaissances d’entreprise intégrant un moteur RAG basé sur l’IA pour l’interrogation sémantique de la documentation technique.',
    },
    highlights: {
      en: [
        'Architected a full-stack knowledge platform centralizing technical documentation from requirements analysis through testing and business-user adoption.',
        'Integrated a RAG (Retrieval-Augmented Generation) pipeline allowing teams to query internal PDFs in natural language and receive grounded, contextual answers.',
        'Implemented technical document parsing, vector indexing (pgvector), and semantic search going beyond keyword matching.',
        'Delivered a modern React + Material UI frontend connected to a Java 17 / Spring Boot 3.5.4 + Spring AI backend.',
      ],
      fr: [
        'Conception et développement d’une plateforme de gestion des connaissances centralisant et valorisant la documentation technique, de l’analyse du besoin jusqu’aux tests et à l’exploitation métier.',
        'Intégration d’une solution RAG (Retrieval-Augmented Generation) permettant d’interroger les documents internes en langage naturel avec des réponses contextualisées.',
        'Mise en place de l’extraction PDF, de l’indexation vectorielle (pgvector) et de la recherche sémantique au-delà des mots-clés.',
        'Architecture full-stack combinant Java 17, Spring Boot 3.5.4, Spring AI, React.js, Vite et Material UI.',
      ],
    },
    stack: [
      'Java 17',
      'Spring Boot 3.5.4',
      'Spring AI',
      'React.js',
      'Vite',
      'Material UI',
      'PostgreSQL',
      'pgvector',
      'OpenAI API',
      'Ollama',
      'Apache PDFBox',
      'Maven',
      'Git',
    ],
  },
  {
    id: 'abhs',
    track: 'software',
    role: {
      en: 'Web Development Intern',
      fr: 'Stagiaire Développement Web',
    },
    type: {
      en: 'Initiation Internship',
      fr: 'Stage d’initiation',
    },
    company: 'ABHS',
    location: {
      en: 'Morocco',
      fr: 'Maroc',
    },
    period: {
      en: 'Initiation Internship',
      fr: 'Stage d’initiation',
    },
    summary: {
      en: 'Developed a web application for monitoring dam water reserves, centralizing hydrological measurements and streamlining daily operational workflows.',
      fr: 'Développement d’une application web de suivi des retenues d’eau des barrages, facilitant la centralisation, la consultation et l’exploitation des données hydrauliques.',
    },
    highlights: {
      en: [
        'Built complete CRUD workflows for dam management and daily hydrological reserve tracking.',
        'Modeled and optimized the relational MySQL database using the MERISE methodology (MCD, MLD, MPD) to ensure data integrity.',
        'Designed a responsive, ergonomic web interface tailored for daily institutional use, and participated in testing and validation.',
      ],
      fr: [
        'Implémentation des fonctionnalités CRUD pour la gestion des barrages et le suivi des mesures hydrologiques.',
        'Modélisation et optimisation de la base de données MySQL selon la méthode MERISE (MCD, MLD, MPD) pour garantir cohérence et intégrité.',
        'Développement d’une interface web responsive et ergonomique adaptée à un usage quotidien ; participation aux tests et à la validation.',
      ],
    },
    stack: ['PHP', 'HTML', 'CSS', 'Bootstrap', 'JavaScript', 'MySQL', 'MERISE'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'fraud-detection',
    track: 'ai',
    featured: true,
    year: '2026',
    accent: 'violet',
    title: {
      en: 'Financial Fraud Detection with Graph Deep Learning',
      fr: 'Détection intelligente des fraudes financières par Deep Learning',
    },
    subtitle: {
      en: 'Graph Neural Networks (GraphSAGE) · FastAPI · React',
      fr: 'Graph Neural Networks (GraphSAGE) · FastAPI · React',
    },
    description: {
      en: 'Deep Learning fraud detection system modeling relationships between accounts and transactions through Graph Neural Networks (GraphSAGE), paired with an interactive risk dashboard.',
      fr: 'Système de détection des transactions financières frauduleuses exploitant les Graph Neural Networks (GNN) et l’architecture GraphSAGE, accompagné d’un tableau de bord interactif.',
    },
    architectureNote: {
      en: 'Combines graph topology embeddings with tabular transaction features, served via FastAPI to a React monitoring dashboard.',
      fr: 'Combine les embeddings de graphes avec les variables transactionnelles, exposés via FastAPI vers une interface React.',
    },
    highlights: {
      en: [
        'Modeled account-to-transaction graphs using GNN and GraphSAGE architectures to capture relational fraud patterns.',
        'Built data preprocessing, feature extraction, and classification training pipelines in PyTorch and Scikit-learn.',
        'Evaluated model performance with tailored imbalance-aware metrics and surfaced high-risk transactions in an interactive React + FastAPI dashboard.',
      ],
      fr: [
        'Analyse des relations entre comptes et transactions à l’aide des Graph Neural Networks (GNN) et de l’architecture GraphSAGE.',
        'Prétraitement des données, extraction des caractéristiques et entraînement de modèles de classification.',
        'Évaluation via des métriques adaptées et visualisation des transactions à risque dans un tableau de bord interactif FastAPI + React.',
      ],
    },
    stack: ['Python', 'PyTorch', 'GraphSAGE', 'Pandas', 'Scikit-learn', 'FastAPI', 'React'],
  },
  {
    id: 'devtrack',
    track: 'software',
    featured: true,
    year: '2026',
    accent: 'indigo',
    title: {
      en: 'DevTrack — Project & Kanban Collaboration Platform',
      fr: 'DevTrack — Plateforme de gestion de projets et de tâches',
    },
    subtitle: {
      en: 'Spring Boot · React · TypeScript · PostgreSQL',
      fr: 'Spring Boot · React · TypeScript · PostgreSQL',
    },
    description: {
      en: 'Full-stack project and task management platform enabling team creation, task assignment, role-based access control, and interactive Kanban progress tracking.',
      fr: 'Application web complète de gestion de projets permettant la création d’équipes, l’attribution de tâches, un tableau Kanban interactif et une gestion fine des droits d’accès.',
    },
    architectureNote: {
      en: 'Layered Spring Boot REST API secured with JWT & RBAC, consumed by a strongly-typed React + TypeScript frontend.',
      fr: 'API REST Spring Boot sécurisée par JWT et RBAC, connectée à PostgreSQL via Spring Data JPA et consommée en React + TypeScript.',
    },
    highlights: {
      en: [
        'Implemented interactive Kanban boards with team management and differentiated role-based permissions.',
        'Secured REST endpoints using Spring Boot, Spring Security, and JWT backed by PostgreSQL & Spring Data JPA.',
        'Covered business logic with JUnit and Mockito unit tests and automated builds with Maven.',
      ],
      fr: [
        'Suivi de l’avancement des tâches via un tableau Kanban interactif et gestion des rôles utilisateurs à droits différenciés.',
        'Développement d’une API REST sécurisée avec Spring Boot, Spring Security et JWT connectée à PostgreSQL via Spring Data JPA.',
        'Réalisation de l’interface en React et TypeScript avec tests unitaires (JUnit, Mockito) et build Maven.',
      ],
    },
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL',
      'JWT',
      'React',
      'TypeScript',
      'JUnit',
      'Mockito',
      'Maven',
    ],
  },
  {
    id: 'product-recognition',
    track: 'ai',
    featured: true,
    year: '2026',
    accent: 'cyan',
    title: {
      en: 'Intelligent Product Recognition System',
      fr: 'Système intelligent de reconnaissance de produits',
    },
    subtitle: {
      en: 'Computer Vision · YOLO · CNN · PyTorch',
      fr: 'Vision par ordinateur · YOLO · CNN · PyTorch',
    },
    description: {
      en: 'End-to-end computer vision pipeline for automated detection and classification of products from images, combining OpenCV preprocessing, CNN feature extraction, and YOLO object detection.',
      fr: 'Système de détection et d’identification automatique de produits à partir d’images, de l’acquisition et du prétraitement jusqu’à la prédiction.',
    },
    architectureNote: {
      en: 'Multi-stage vision pipeline pairing OpenCV normalization with YOLO bounding-box detection and PyTorch CNN classification.',
      fr: 'Pipeline vision combinant prétraitement OpenCV, détection d’objets YOLO et classification par réseaux convolutifs PyTorch.',
    },
    highlights: {
      en: [
        'Preprocessed image datasets using OpenCV and extracted visual features with Convolutional Neural Networks (CNN).',
        'Trained and benchmarked YOLO object detection and PyTorch classification models supported by Pandas, NumPy, and Scikit-learn.',
        'Structured the codebase for reproducibility and clean version tracking with Git/GitHub.',
      ],
      fr: [
        'Prétraitement des images avec OpenCV et extraction de caractéristiques visuelles via réseaux de neurones convolutifs (CNN).',
        'Entraînement et évaluation de modèles de détection (YOLO) et de classification avec PyTorch.',
        'Structuration modulaire du projet et suivi de versions avec Git/GitHub pour garantir reproductibilité et maintenabilité.',
      ],
    },
    stack: ['Python', 'OpenCV', 'PyTorch', 'YOLO', 'CNN', 'NumPy', 'Pandas', 'Scikit-learn', 'GitHub'],
  },
  {
    id: 'helpdesk-pro',
    track: 'software',
    year: '2026',
    accent: 'emerald',
    title: {
      en: 'HelpDesk Pro — Incident & Ticket Management',
      fr: 'HelpDesk Pro — Plateforme de gestion des incidents',
    },
    subtitle: {
      en: 'REST API · Spring Security · Swagger · JUnit',
      fr: 'API REST · Spring Security · Swagger · JUnit',
    },
    description: {
      en: 'Enterprise-grade support ticketing REST backend enabling full incident lifecycle management, priority routing, agent assignment, and interactive OpenAPI documentation.',
      fr: 'Application de gestion des tickets d’assistance basée sur une architecture REST permettant le suivi complet des incidents, la gestion des priorités et l’affectation aux agents.',
    },
    architectureNote: {
      en: 'Stateless JWT authentication, role authorization, OpenAPI/Swagger specification, and comprehensive unit test coverage.',
      fr: 'Authentification JWT stateless, gestion des rôles, documentation Swagger/OpenAPI et couverture de tests JUnit/Mockito.',
    },
    highlights: {
      en: [
        'Built full ticket lifecycle workflows covering priority levels, status transitions, and support agent assignment.',
        'Secured endpoints with Spring Security & JWT and persisted relational data via Spring Data JPA and PostgreSQL.',
        'Documented all endpoints with Swagger/OpenAPI and wrote automated unit tests using JUnit and Mockito.',
      ],
      fr: [
        'Gestion des priorités, des statuts des tickets et affectation des demandes aux agents de support.',
        'Sécurisation de l’API avec Spring Security et JWT ; persistance des données avec Spring Data JPA et PostgreSQL.',
        'Tests unitaires avec JUnit et Mockito, documentation API via Swagger/OpenAPI et build Maven.',
      ],
    },
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'PostgreSQL',
      'JWT',
      'JUnit',
      'Mockito',
      'Swagger/OpenAPI',
      'Maven',
    ],
  },
  {
    id: 'ecommerce',
    track: 'software',
    year: '2026',
    accent: 'indigo',
    title: {
      en: 'Full-Stack E-Commerce Platform',
      fr: 'Plateforme e-commerce Full-Stack',
    },
    subtitle: {
      en: 'Spring Boot · React · MySQL · JWT RBAC',
      fr: 'Spring Boot · React · MySQL · JWT RBAC',
    },
    description: {
      en: 'Complete online storefront and administration suite featuring product catalog browsing, shopping cart management, order tracking, and role-protected admin controls.',
      fr: 'Plateforme e-commerce complète intégrant catalogue produits, gestion du panier, suivi des commandes et tableau de bord administrateur sécurisé.',
    },
    architectureNote: {
      en: 'Role-separated JWT security (ADMIN & CUSTOMER) driving a React storefront and management back-office over MySQL.',
      fr: 'Sécurité JWT différenciée (ADMIN et CUSTOMER) alimentant une boutique React et un back-office de gestion sous MySQL.',
    },
    highlights: {
      en: [
        'Implemented secure JWT authentication and role-based access control distinguishing ADMIN and CUSTOMER flows.',
        'Created an admin dashboard for managing products, categories, and customer orders.',
        'Connected a responsive React frontend to a Spring Boot REST API backed by MySQL.',
      ],
      fr: [
        'Système d’authentification sécurisé avec JWT et gestion des rôles (ADMIN et CUSTOMER).',
        'Tableau de bord administrateur pour la gestion des produits, des catégories et des commandes.',
        'Interface utilisateur en React intégrée à une API REST Spring Boot et une base MySQL.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'React', 'JavaScript', 'MySQL', 'JWT', 'Maven'],
  },
  {
    id: 'road-accidents',
    track: 'ai',
    year: '2026',
    accent: 'cyan',
    title: {
      en: 'Road Accident Severity Prediction',
      fr: 'Prédiction de la gravité des accidents routiers',
    },
    subtitle: {
      en: 'Machine Learning · Scikit-learn · EDA',
      fr: 'Machine Learning · Scikit-learn · Analyse de données',
    },
    description: {
      en: 'Supervised Machine Learning pipeline predicting road accident severity from weather, time-of-day, and traffic conditions, complete with exploratory analysis and factor interpretability.',
      fr: 'Modèle de Machine Learning prédisant la gravité des accidents routiers à partir de la météo, de l’horaire et des conditions de circulation.',
    },
    architectureNote: {
      en: 'Structured preprocessing pipeline (imputation, categorical encoding) benchmarking multiple Scikit-learn classifiers.',
      fr: 'Pipeline de préparation des données (valeurs manquantes, encodage) et comparaison de plusieurs classifieurs Scikit-learn.',
    },
    highlights: {
      en: [
        'Performed exploratory data analysis, missing-value handling, and categorical feature encoding with Pandas and NumPy.',
        'Trained and benchmarked multiple classification models in Scikit-learn using appropriate evaluation metrics.',
        'Visualized model outcomes and analyzed the most influential risk factors with Matplotlib.',
      ],
      fr: [
        'Exploration, nettoyage et préparation du jeu de données avec Pandas et NumPy (valeurs manquantes, encodage catégoriel).',
        'Entraînement et comparaison de plusieurs modèles de classification avec Scikit-learn et métriques d’évaluation adaptées.',
        'Visualisation des résultats et analyse des facteurs les plus influents avec Matplotlib.',
      ],
    },
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-ml',
    track: 'ai',
    title: {
      en: 'AI, Machine Learning & Computer Vision',
      fr: 'IA, Machine Learning & Vision par ordinateur',
    },
    skills: [
      'PyTorch',
      'Scikit-learn',
      'Deep Learning',
      'Machine Learning',
      'RAG (Retrieval-Augmented Generation)',
      'Spring AI',
      'OpenAI API',
      'Ollama',
      'pgvector',
      'Graph Neural Networks (GNN)',
      'GraphSAGE',
      'Computer Vision',
      'YOLO',
      'CNN',
      'OpenCV',
      'Reinforcement Learning (DQN)',
      'Recommendation Systems',
      'Pandas',
      'NumPy',
      'Matplotlib',
    ],
  },
  {
    id: 'backend',
    track: 'software',
    title: {
      en: 'Backend Engineering & APIs',
      fr: 'Développement Backend & APIs',
    },
    skills: [
      'Java 17',
      'Spring Boot',
      'Spring Security',
      'Spring Data JPA',
      'REST API',
      'JWT',
      'FastAPI',
      'Flask',
      'Node.js',
      'Laravel',
      'PHP',
      'Swagger / OpenAPI',
      'Apache PDFBox',
    ],
  },
  {
    id: 'frontend',
    track: 'software',
    title: {
      en: 'Frontend & Web Interfaces',
      fr: 'Frontend & Interfaces Web',
    },
    skills: [
      'React',
      'TypeScript',
      'JavaScript',
      'Angular',
      'Vite',
      'Material UI',
      'HTML5 / CSS3',
      'Bootstrap',
    ],
  },
  {
    id: 'data-qa',
    track: 'core',
    title: {
      en: 'Databases, Testing & Engineering Tools',
      fr: 'Bases de données, Tests & Outils',
    },
    skills: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Oracle',
      'JUnit',
      'Mockito',
      'Unit & Integration Testing',
      'Docker',
      'Cloud Computing',
      'Git / GitHub',
      'Maven',
      'Linux',
      'MERISE (MCD / MLD / MPD)',
      'OOP & Data Structures',
      'C',
      'SQL',
      'Cisco Packet Tracer',
    ],
  },
];

export const education: EducationItem[] = [
  {
    id: 'ensaf-ing',
    degree: {
      en: 'Engineering Cycle in Software Engineering & Artificial Intelligence',
      fr: 'Cycle ingénieur en Génie Logiciel et Intelligence Artificielle',
    },
    institution: 'ENSA Fès',
    period: '2024 – 2027',
    badge: {
      en: 'In Progress',
      fr: 'En cours',
    },
  },
  {
    id: 'ensaf-prepa',
    degree: {
      en: 'Integrated Preparatory Cycle',
      fr: 'Cycle préparatoire intégré',
    },
    institution: 'ENSA Fès',
    period: '2021 – 2024',
  },
  {
    id: 'bac',
    degree: {
      en: 'Baccalaureate in Physical Sciences',
      fr: 'Baccalauréat Sciences Physiques',
    },
    institution: 'Morocco',
    period: '2021',
    badge: {
      en: 'Highest Honors (Très Bien)',
      fr: 'Mention Très Bien',
    },
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'aws-cloud',
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'Amazon Web Services (AWS Academy)',
    track: 'cloud',
  },
  {
    id: 'ibm-ai',
    title: 'AI Fundamentals: Foundations for Understanding AI',
    issuer: 'IBM',
    track: 'ai',
  },
  {
    id: 'ibm-web',
    title: 'Web Development Fundamentals',
    issuer: 'IBM',
    track: 'software',
  },
];

export const spokenLanguages: SpokenLanguage[] = [
  {
    name: { en: 'Arabic', fr: 'Arabe' },
    level: { en: 'Native', fr: 'Langue maternelle' },
    percent: 100,
  },
  {
    name: { en: 'French', fr: 'Français' },
    level: { en: 'Proficient', fr: 'Bonne maîtrise' },
    percent: 90,
  },
  {
    name: { en: 'English', fr: 'Anglais' },
    level: { en: 'Proficient', fr: 'Bonne maîtrise' },
    percent: 90,
  },
  {
    name: { en: 'Spanish', fr: 'Espagnol' },
    level: { en: 'Basic', fr: 'Notions de base' },
    percent: 35,
  },
  {
    name: { en: 'German', fr: 'Allemand' },
    level: { en: 'Basic', fr: 'Notions de base' },
    percent: 35,
  },
];

export const softSkills = {
  en: ['Teamwork', 'Discipline', 'Curiosity', 'Initiative', 'Self-confidence'],
  fr: ['Travail en équipe', 'Discipline', 'Curiosité', 'Prise d’initiative', 'Confiance en soi'],
};

export const uiLabels = {
  nav: {
    about: { en: 'About', fr: 'Profil' },
    experience: { en: 'Experience', fr: 'Expériences' },
    projects: { en: 'Projects', fr: 'Projets' },
    skills: { en: 'Skills', fr: 'Compétences' },
    credentials: { en: 'Education', fr: 'Formation' },
    contact: { en: 'Contact', fr: 'Contact' },
  },
  trackSelector: {
    label: { en: 'Portfolio Lens:', fr: 'Vue du profil :' },
    all: { en: 'Unified (SE + AI)', fr: 'Unifié (GL + IA)' },
    software: { en: 'Software Engineering', fr: 'Génie Logiciel' },
    ai: { en: 'AI & Data Science', fr: 'IA & Data Science' },
  },
  actions: {
    viewProjects: { en: 'Explore Projects', fr: 'Voir les projets' },
    resumePreview: { en: 'CV / Resume View', fr: 'Aperçu CV' },
    contactMe: { en: 'Get in Touch', fr: 'Me contacter' },
    copyEmail: { en: 'Copy Email', fr: 'Copier l’email' },
    copied: { en: 'Copied!', fr: 'Copié !' },
    viewDetails: { en: 'Architecture & Details', fr: 'Architecture & Détails' },
    printResume: { en: 'Print / Save PDF', fr: 'Imprimer / PDF' },
  },
  sections: {
    aboutTitle: { en: 'Bridging Systems & Intelligence', fr: 'Entre Ingénierie Logicielle & IA' },
    expTitle: { en: 'Professional Experience', fr: 'Expérience Professionnelle' },
    projTitle: { en: 'Selected Engineering & AI Projects', fr: 'Projets Académiques & Personnels' },
    skillsTitle: { en: 'Technical Stack', fr: 'Compétences Techniques' },
    eduTitle: { en: 'Education & Certifications', fr: 'Formation & Certifications' },
    langTitle: { en: 'Languages & Soft Skills', fr: 'Langues & Soft Skills' },
    contactTitle: { en: 'Let’s Build Something Impactful', fr: 'Collaborons sur votre prochain projet' },
  },
};
