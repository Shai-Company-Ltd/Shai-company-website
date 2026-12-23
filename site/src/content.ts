/**
 * Contenu du site en 4 langues (FR, EN, ES, DE).
 * Chaque fait vient des sources du dépôt (legal/, sites des apps, shai.biz) ou des consignes de Shaï.
 * Seuls les liens vérifiés sont proposés en CTA.
 */

import type { Localized } from "./i18n";

export type Cta = { label: Localized; href: string };

export type AppEntry = {
  id: string;
  name: string;
  /** Nom court dans le schéma. */
  short?: string;
  /** Chemin du logo ; absent pour un monogramme typographique (ex. AT). */
  logo?: string;
  /** Monogramme si aucun logo image n’est fourni. */
  monogram?: string;
  line: Localized;
  detail: Localized;
  status: Localized;
  ctas: Cta[];
  /** Domaine affiché en texte sobre quand le site n’est pas encore ouvert. */
  domainNote?: string;
  /** Affiche la mention « En construction » dans le schéma. */
  inDevelopment?: boolean;
  parent: "sas" | "ndf" | "ou" | "notianote";
  tint: string;
};

const NN = "/apps/notianote.png";

export const apps: readonly AppEntry[] = [
  {
    id: "notianote-app",
    name: "NotiaNote App",
    short: "NotiaNote App",
    logo: NN,
    parent: "notianote",
    tint: "#8f6bff",
    line: {
      fr: "Notes, emploi du temps et devoirs dans une seule appli",
      en: "Grades, timetable and homework in one app",
      es: "Notas, horario y deberes en una sola aplicación",
      de: "Noten, Stundenplan und Hausaufgaben in einer App",
    },
    detail: {
      fr: "Se connecte à Pronote, ÉcoleDirecte, Skolengo et aux autres services de l’établissement. Sur iPhone, Android et navigateur.",
      en: "Connects to Pronote, ÉcoleDirecte, Skolengo and other school portals. Available on iPhone, Android and web.",
      es: "Se conecta a Pronote, ÉcoleDirecte, Skolengo y otros servicios del centro. En iPhone, Android y navegador.",
      de: "Verbindet sich mit Pronote, ÉcoleDirecte, Skolengo und weiteren Schulportalen. Für iPhone, Android und Web.",
    },
    status: {
      fr: "iPhone, Android, web",
      en: "iPhone, Android, web",
      es: "iPhone, Android, web",
      de: "iPhone, Android, Web",
    },
    ctas: [
      {
        label: { fr: "App Store", en: "App Store", es: "App Store", de: "App Store" },
        href: "https://apps.apple.com/fr/app/notianote/id6758548199",
      },
      {
        label: { fr: "Version web", en: "Web version", es: "Versión web", de: "Webversion" },
        href: "https://app.notianote.fr",
      },
    ],
  },
  {
    id: "notianote-ia",
    name: "NotiaNote IA",
    short: "NotiaNote IA",
    logo: NN,
    parent: "notianote",
    tint: "#6d7bff",
    line: {
      fr: "Notia, l’assistante scolaire",
      en: "Notia, the study assistant",
      es: "Notia, la asistente escolar",
      de: "Notia, die Lernassistentin",
    },
    detail: {
      fr: "Elle guide avec des indices avant la solution, puis prépare fiches de révision, QCM et flashcards. Gratuite pour commencer, dès 11 ans avec l’accord des parents.",
      en: "Guides students with hints before giving the answer, then builds revision sheets, quizzes and flashcards. Free to start, from age 11 with parental consent.",
      es: "Guía con pistas antes de dar la solución y prepara fichas de repaso, cuestionarios y tarjetas. Gratis para empezar, desde los 11 años con permiso de los padres.",
      de: "Hilft zuerst mit Hinweisen statt fertigen Lösungen und erstellt Lernzettel, Quizze und Karteikarten. Kostenloser Einstieg, ab 11 Jahren mit Einverständnis der Eltern.",
    },
    status: { fr: "Web", en: "Web", es: "Web", de: "Web" },
    ctas: [
      {
        label: { fr: "Ouvrir Notia", en: "Open Notia", es: "Abrir Notia", de: "Notia öffnen" },
        href: "https://ia.notianote.fr",
      },
    ],
  },
  {
    id: "left-to-live",
    name: "Left to Live",
    logo: "/apps/left-to-live.png",
    parent: "sas",
    tint: "#ff4d6d",
    line: {
      fr: "Le temps qu’il reste, en battements de cœur",
      en: "Time remaining, counted in heartbeats",
      es: "El tiempo que queda, en latidos del corazón",
      de: "Die verbleibende Zeit, gezählt in Herzschlägen",
    },
    detail: {
      fr: "Affiche le temps restant en années, en jours et en battements de cœur, sur iPhone et Apple Watch. Gratuite, sortie le 20 août 2026.",
      en: "Displays remaining time in years, days and heartbeats on iPhone and Apple Watch. Free, released on 20 August 2026.",
      es: "Muestra el tiempo restante en años, días y latidos en iPhone y Apple Watch. Gratuita, lanzada el 20 de agosto de 2026.",
      de: "Zeigt die verbleibende Zeit in Jahren, Tagen und Herzschlägen auf iPhone und Apple Watch. Kostenlos, erschienen am 20. August 2026.",
    },
    status: {
      fr: "iPhone, Apple Watch",
      en: "iPhone, Apple Watch",
      es: "iPhone, Apple Watch",
      de: "iPhone, Apple Watch",
    },
    ctas: [
      {
        label: { fr: "App Store", en: "App Store", es: "App Store", de: "App Store" },
        href: "https://apps.apple.com/fr/app/left-to-live/id6793693539",
      },
    ],
  },
  {
    id: "bitixe",
    name: "Bitixe",
    logo: "/apps/bitixe.svg",
    parent: "ou",
    tint: "#0167f8",
    line: {
      fr: "Le trading crypto, en français",
      en: "Crypto trading, in French",
      es: "Trading de criptomonedas, en francés",
      de: "Krypto-Trading auf Französisch",
    },
    detail: {
      fr: "Compte créé avec Google, Apple ou e-mail, portefeuille non custodial : les fonds restent à l’utilisateur. Le trading comporte un risque élevé de perte.",
      en: "Sign up with Google, Apple or email, non-custodial wallet: users keep control of their funds. Trading carries a high risk of loss.",
      es: "Cuenta creada con Google, Apple o correo, cartera sin custodia: los fondos pertenecen al usuario. El trading conlleva un alto riesgo de pérdida.",
      de: "Konto per Google, Apple oder E-Mail, Non-Custodial-Wallet: Die Mittel bleiben beim Nutzer. Trading ist mit hohem Verlustrisiko verbunden.",
    },
    status: { fr: "Web", en: "Web", es: "Web", de: "Web" },
    ctas: [
      {
        label: { fr: "Ouvrir Bitixe", en: "Open Bitixe", es: "Abrir Bitixe", de: "Bitixe öffnen" },
        href: "https://app.bitixe.com",
      },
    ],
  },
  {
    id: "notianote-education",
    name: "NotiaNote Éducation",
    short: "NotiaNote Éducation",
    logo: NN,
    parent: "ndf",
    tint: "#5a6bff",
    line: {
      fr: "La vie scolaire des établissements",
      en: "School management for institutions",
      es: "Gestión escolar para centros educativos",
      de: "Schulverwaltung für Bildungseinrichtungen",
    },
    detail: {
      fr: "Une plateforme pour la direction, les professeurs, les élèves et les parents : emplois du temps, notes, cahier de textes et échanges avec les familles.",
      en: "A platform for school leadership, teachers, students and parents: timetables, grades, lesson logs and family messaging.",
      es: "Una plataforma para la dirección, el profesorado, el alumnado y las familias: horarios, notas, agenda y comunicación.",
      de: "Eine Plattform für Schulleitung, Lehrkräfte, Schüler und Eltern: Stundenpläne, Noten, Klassenbuch und Elternkommunikation.",
    },
    status: {
      fr: "En préparation",
      en: "In preparation",
      es: "En preparación",
      de: "In Vorbereitung",
    },
    ctas: [
      {
        label: { fr: "En savoir plus", en: "Learn more", es: "Más información", de: "Mehr erfahren" },
        href: "https://notianote.fr/edu/",
      },
    ],
  },
  {
    id: "fuel-tracker",
    name: "Fuel Tracker",
    logo: "/apps/fuel-tracker.png",
    parent: "ndf",
    tint: "#3ccf4e",
    line: {
      fr: "Le prix des carburants autour de vous",
      en: "Fuel prices around you",
      es: "El precio del combustible cerca de ti",
      de: "Kraftstoffpreise in Ihrer Nähe",
    },
    detail: {
      fr: "Une carte des stations, en vert quand c’est moins cher, avec bornes de recharge, itinéraires et favoris. Gratuite, sur iPhone et iPad.",
      en: "A map of fuel stations highlighted in green when cheaper, with EV chargers, routes and favourites. Free on iPhone and iPad.",
      es: "Mapa de gasolineras en verde cuando son más baratas, con puntos de recarga, rutas y favoritos. Gratis en iPhone y iPad.",
      de: "Karte der Tankstellen, grün bei günstigen Preisen, mit Ladestationen, Routen und Favoriten. Kostenlos für iPhone und iPad.",
    },
    status: {
      fr: "iPhone, iPad, web",
      en: "iPhone, iPad, web",
      es: "iPhone, iPad, web",
      de: "iPhone, iPad, Web",
    },
    ctas: [
      {
        label: { fr: "App Store", en: "App Store", es: "App Store", de: "App Store" },
        href: "https://apps.apple.com/fr/app/fuel-tracker-prix-carburant/id6818145924",
      },
      {
        label: { fr: "Site web", en: "Website", es: "Sitio web", de: "Website" },
        href: "https://fueltracker.fr",
      },
    ],
  },
  {
    id: "probagoal",
    name: "ProbaGoal",
    logo: "/apps/probagoal.png",
    parent: "ndf",
    tint: "#8a86b8",
    line: {
      fr: "Les probabilités d’un match, calculées sur l’historique",
      en: "Match probabilities calculated from historical results",
      es: "Probabilidades de un partido calculadas sobre el historial",
      de: "Spielwahrscheinlichkeiten aus historischen Ergebnissen",
    },
    detail: {
      fr: "Domicile, nul ou extérieur, d’après les résultats passés. Ce n’est ni un conseil de bookmaker ni un site de paris.",
      en: "Home, draw or away, based on past results. Neither bookmaker advice nor a betting site.",
      es: "Local, empate o visitante según resultados pasados. No es asesoramiento de apuestas ni una casa de apuestas.",
      de: "Heimsieg, Unentschieden oder Auswärtssieg auf Basis vergangener Ergebnisse. Weder Wettberatung noch Wettanbieter.",
    },
    status: { fr: "Web", en: "Web", es: "Web", de: "Web" },
    ctas: [
      {
        label: { fr: "Ouvrir ProbaGoal", en: "Open ProbaGoal", es: "Abrir ProbaGoal", de: "ProbaGoal öffnen" },
        href: "https://probagoal.com",
      },
    ],
  },
  {
    id: "love-map",
    name: "Love Map",
    logo: "/apps/love-map.png",
    parent: "ndf",
    tint: "#e05cf0",
    inDevelopment: true,
    line: {
      fr: "Une carte privée de souvenirs, partagée entre amis",
      en: "A private map of memories, shared with friends",
      es: "Un mapa privado de recuerdos, compartido entre amigos",
      de: "Eine private Karte für Erinnerungen, geteilt mit Freunden",
    },
    detail: {
      fr: "Lieux, notes, photos et groupes.",
      en: "Places, notes, photos and groups.",
      es: "Lugares, notas, fotos y grupos.",
      de: "Orte, Notizen, Fotos und Gruppen.",
    },
    status: {
      fr: "En construction",
      en: "In development",
      es: "En construcción",
      de: "In Entwicklung",
    },
    ctas: [],
  },
  {
    id: "1jour1fait",
    name: "1 jour 1 fait",
    logo: "/apps/1jour1fait.png",
    parent: "ndf",
    tint: "#f2b233",
    inDevelopment: true,
    line: {
      fr: "Un fait de culture générale par jour",
      en: "One general-knowledge fact every day",
      es: "Un dato de cultura general cada día",
      de: "Jeden Tag ein Fakt aus der Allgemeinbildung",
    },
    detail: {
      fr: "Application mobile avec quiz, favoris et archives.",
      en: "Mobile app with quizzes, favourites and archives.",
      es: "Aplicación móvil con cuestionarios, favoritos y archivos.",
      de: "Mobile App mit Quiz, Favoriten und Archiv.",
    },
    status: {
      fr: "En construction",
      en: "In development",
      es: "En construcción",
      de: "In Entwicklung",
    },
    ctas: [],
  },
  {
    id: "autotracker",
    name: "AutoTracker",
    monogram: "AT",
    parent: "ndf",
    tint: "#6d7bff",
    inDevelopment: true,
    domainNote: "autotracker.fr",
    line: {
      fr: "Le rapport d’historique d’un véhicule",
      en: "Vehicle history report",
      es: "Informe del historial de un vehículo",
      de: "Fahrzeughistorien-Bericht",
    },
    detail: {
      fr: "autotracker.fr, bientôt disponible.",
      en: "autotracker.fr, coming soon.",
      es: "autotracker.fr, disponible próximamente.",
      de: "autotracker.fr, demnächst verfügbar.",
    },
    status: {
      fr: "En construction",
      en: "In development",
      es: "En construcción",
      de: "In Entwicklung",
    },
    ctas: [],
  },
];

export type Entity = {
  id: string;
  name: string;
  kind: Localized;
  /** Mention sobre sous le nom (ex. société en cours de création). */
  note?: Localized;
  facts: Localized<string[]>;
  logo?: string;
};

/**
 * Structure donnée par Shaï (19 décembre 2026) :
 * Shai Company (nom commercial) →
 * - Shai Company France SAS (NotiaNote App et IA, Left to Live)
 * - Bitixe OÜ (société estonienne en cours de création → Bitixe)
 * - NDF (NotiaNote Éducation, Fuel Tracker, ProbaGoal, puis en construction : Love Map, 1 jour 1 fait, AutoTracker)
 */
export const entities: Record<"holding" | "sas" | "ou" | "ndf" | "notianote", Entity> = {
  holding: {
    id: "holding",
    name: "Shai Company",
    kind: {
      fr: "Nom commercial",
      en: "Trade name",
      es: "Nombre comercial",
      de: "Handelsname",
    },
    facts: {
      fr: [
        "Nom commercial regroupant les sociétés et applications",
        "Conception et édition d’applications grand public",
      ],
      en: [
        "Trade name bringing together the entities and applications",
        "Design and publishing of consumer applications",
      ],
      es: [
        "Nombre comercial que agrupa las sociedades y aplicaciones",
        "Diseño y edición de aplicaciones para el público general",
      ],
      de: [
        "Handelsname für die Gesellschaften und Anwendungen",
        "Entwicklung und Veröffentlichung von Anwendungen für den Alltag",
      ],
    },
  },
  sas: {
    id: "sas",
    name: "Shai Company France SAS",
    kind: { fr: "Société", en: "Company", es: "Sociedad", de: "Gesellschaft" },
    facts: {
      fr: ["Édite NotiaNote (application et IA) et Left to Live"],
      en: ["Publishes NotiaNote (app and AI) and Left to Live"],
      es: ["Edita NotiaNote (aplicación e IA) y Left to Live"],
      de: ["Veröffentlicht NotiaNote (App und KI) sowie Left to Live"],
    },
  },
  ou: {
    id: "ou",
    name: "Bitixe OÜ",
    kind: {
      fr: "En construction",
      en: "In development",
      es: "En construcción",
      de: "In Entwicklung",
    },
    note: {
      fr: "Disponible dans quelques mois",
      en: "Available in a few months",
      es: "Disponible en unos meses",
      de: "In wenigen Monaten verfügbar",
    },
    facts: {
      fr: ["Société estonienne en cours de création", "Accueillera Bitixe"],
      en: ["Estonian company currently being incorporated", "Will operate Bitixe"],
      es: ["Sociedad estonia en proceso de creación", "Acogerá Bitixe"],
      de: ["Estnische Gesellschaft in Gründung", "Wird Bitixe betreiben"],
    },
  },
  ndf: {
    id: "ndf",
    name: "NDF",
    kind: {
      fr: "Non défini",
      en: "Undefined",
      es: "No definido",
      de: "Nicht definiert",
    },
    facts: {
      fr: [
        "Applications dont l’entité n’est pas encore définie",
        "NotiaNote Éducation, Fuel Tracker et ProbaGoal",
        "En construction : Love Map, 1 jour 1 fait et AutoTracker",
      ],
      en: [
        "Applications whose entity is not yet defined",
        "NotiaNote Éducation, Fuel Tracker and ProbaGoal",
        "In development: Love Map, 1 jour 1 fait and AutoTracker",
      ],
      es: [
        "Aplicaciones cuya entidad aún no está definida",
        "NotiaNote Éducation, Fuel Tracker y ProbaGoal",
        "En construcción: Love Map, 1 jour 1 fait y AutoTracker",
      ],
      de: [
        "Anwendungen ohne festgelegte Gesellschaft",
        "NotiaNote Éducation, Fuel Tracker und ProbaGoal",
        "In Entwicklung: Love Map, 1 jour 1 fait und AutoTracker",
      ],
    },
  },
  notianote: {
    id: "notianote",
    name: "NotiaNote",
    kind: { fr: "Produit", en: "Product", es: "Producto", de: "Produkt" },
    logo: NN,
    facts: {
      fr: [
        "La vie scolaire dans une seule appli",
        "Deux offres dans Shai Company France SAS : l’application et l’IA Notia",
      ],
      en: [
        "School life in one app",
        "Two products under Shai Company France SAS: the app and Notia AI",
      ],
      es: [
        "La vida escolar en una sola aplicación",
        "Dos productos en Shai Company France SAS: la aplicación y la IA Notia",
      ],
      de: [
        "Der Schulalltag in einer App",
        "Zwei Angebote bei Shai Company France SAS: die App und die KI Notia",
      ],
    },
  },
};

/** Ordre d’affichage des enfants de chaque nœud du schéma. */
export const childrenOf = (id: string): string[] => {
  switch (id) {
    case "holding": return ["sas", "ou", "ndf"];
    case "sas": return ["notianote", "left-to-live"];
    case "ou": return apps.filter((a) => a.parent === "ou").map((a) => a.id);
    case "notianote": return apps.filter((a) => a.parent === "notianote").map((a) => a.id);
    case "ndf": return apps.filter((a) => a.parent === "ndf").map((a) => a.id);
    default: return [];
  }
};

export const parentOf = (id: string): string | null => {
  if (id === "holding") return null;
  if (id === "sas" || id === "ou" || id === "ndf") return "holding";
  if (id === "notianote") return "sas";
  const a = apps.find((x) => x.id === id);
  return a ? a.parent : null;
};

export const contactEmail = "contact@shaicompany.com";

export const siteLegal = [
  { href: "/privacy", key: "legalPrivacy" },
  { href: "/cgu", key: "legalTerms" },
] as const;

export const appLegal = [
  { name: "NotiaNote", links: [{ href: "/notianote/privacy", key: "legalPrivacy" }, { href: "/notianote/cgu", key: "legalTerms" }] },
  { name: "Left to Live", links: [{ href: "/left-to-live/privacy", key: "legalPrivacy" }, { href: "/left-to-live/cgu", key: "legalTerms" }] },
] as const;
