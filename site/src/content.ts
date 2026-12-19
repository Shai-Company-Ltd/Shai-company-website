/**
 * Contenu du site. Chaque fait vient d’une source citée en commentaire :
 * pages légales du dépôt (legal/), shaicompany.com/cgu, les sites des apps,
 * shai.biz, ou ce que Shaï a dit lui-même.
 * Seuls les liens vérifiés (réponse 200 le 14 décembre 2026) sont proposés.
 */

export type Cta = { label: string; href: string };

export type AppEntry = {
  id: string;
  name: string;
  /** Nom court dans le schéma. */
  short?: string;
  logo: string;
  line: string;
  detail: string;
  status: string;
  ctas: Cta[];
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
    // notianote.fr
    line: "Notes, emploi du temps et devoirs dans une seule appli",
    detail:
      "Se connecte à Pronote, ÉcoleDirecte, Skolengo et aux autres services de l’établissement. Sur iPhone, Android et navigateur.",
    status: "iPhone, Android, web",
    ctas: [
      { label: "App Store", href: "https://apps.apple.com/fr/app/notianote/id6758548199" },
      { label: "Version web", href: "https://app.notianote.fr" },
    ],
  },
  {
    id: "notianote-ia",
    name: "NotiaNote IA",
    short: "NotiaNote IA",
    logo: NN,
    parent: "notianote",
    tint: "#6d7bff",
    // ia.notianote.fr (méta description), notianote.fr, shai.biz/blog/notianote-ia
    line: "Notia, l’assistante scolaire",
    detail:
      "Elle guide avec des indices avant la solution, puis prépare fiches de révision, QCM et flashcards. Gratuite pour commencer, dès 11 ans avec l’accord des parents.",
    status: "Web",
    ctas: [{ label: "Ouvrir Notia", href: "https://ia.notianote.fr" }],
  },
  {
    id: "notianote-education",
    name: "NotiaNote Éducation",
    short: "NotiaNote Éducation",
    logo: NN,
    parent: "ndf",
    tint: "#5a6bff",
    // notianote.fr/edu
    line: "La vie scolaire des établissements",
    detail:
      "Une plateforme pour la direction, les professeurs, les élèves et les parents : emplois du temps, notes, cahier de textes et échanges avec les familles.",
    status: "En préparation",
    ctas: [{ label: "En savoir plus", href: "https://notianote.fr/edu/" }],
  },
  {
    id: "left-to-live",
    name: "Left to Live",
    logo: "/apps/left-to-live.png",
    parent: "sas",
    tint: "#ff4d6d",
    // shai.biz/blog/left-to-live-app-store
    line: "Le temps qu’il reste, en battements de cœur",
    detail:
      "Affiche le temps restant en années, en jours et en battements de cœur, sur iPhone et Apple Watch. Gratuite, sortie le 20 août 2026.",
    status: "iPhone, Apple Watch",
    ctas: [{ label: "App Store", href: "https://apps.apple.com/fr/app/left-to-live/id6793693539" }],
  },
  {
    id: "bitixe",
    name: "Bitixe",
    logo: "/apps/bitixe.svg",
    parent: "ou",
    tint: "#0167f8",
    // bitixe.com, shai.biz/blog/bitixe
    line: "Le trading crypto, en français",
    detail:
      "Compte créé avec Google, Apple ou e-mail, portefeuille non custodial : les fonds restent à l’utilisateur. Le trading comporte un risque élevé de perte.",
    status: "Web",
    ctas: [{ label: "Ouvrir Bitixe", href: "https://app.bitixe.com" }],
  },
  {
    id: "fuel-tracker",
    name: "Fuel Tracker",
    logo: "/apps/fuel-tracker.png",
    parent: "ndf",
    tint: "#3ccf4e",
    // fueltracker.fr, shai.biz/blog/fuel-tracker-app-store (Google Play non public)
    line: "Le prix des carburants autour de vous",
    detail:
      "Une carte des stations, en vert quand c’est moins cher, avec bornes de recharge, itinéraires et favoris. Gratuite, sur iPhone et iPad.",
    status: "iPhone, iPad, web",
    ctas: [
      { label: "App Store", href: "https://apps.apple.com/fr/app/fuel-tracker-prix-carburant/id6818145924" },
      { label: "Site web", href: "https://fueltracker.fr" },
    ],
  },
  {
    id: "probagoal",
    name: "ProbaGoal",
    logo: "/apps/probagoal.png",
    parent: "ndf",
    tint: "#8a86b8",
    // probagoal.com
    line: "Les probabilités d’un match, calculées sur l’historique",
    detail: "Domicile, nul ou extérieur, d’après les résultats passés. Ce n’est ni un conseil de bookmaker ni un site de paris.",
    status: "Web",
    ctas: [{ label: "Ouvrir ProbaGoal", href: "https://probagoal.com" }],
  },
];

export type Entity = {
  id: string;
  name: string;
  kind: string;
  /** Mention sobre sous le nom (ex. société en cours de création). */
  note?: string;
  facts: string[];
  logo?: string;
};

/**
 * Structure donnée par Shaï (19 décembre 2026) : Shai Company France SAS (NotiaNote App et IA, Left to Live),
 * Bitixe OÜ (société estonienne en cours de création, Bitixe), NDF (NotiaNote Éducation, Fuel Tracker, ProbaGoal).
 * Le nom officiel de la holding est « Shai Company », sans « ltd. ».
 * « NDF » veut dire « non défini » : ces apps n'ont pas encore d'entité définie.
 */
export const entities: Record<"holding" | "sas" | "ou" | "ndf" | "notianote", Entity> = {
  holding: {
    id: "holding",
    name: "Shai Company",
    kind: "Holding",
    facts: [
      "Société d’investissement et d’innovation technologique",
      "Édite et gère les applications du groupe",
    ],
  },
  sas: {
    id: "sas",
    name: "Shai Company France SAS",
    kind: "Société",
    facts: ["Édite NotiaNote (application et IA) et Left to Live"],
  },
  ou: {
    id: "ou",
    name: "Bitixe OÜ",
    kind: "En construction",
    note: "Disponible dans quelques mois",
    facts: ["Société estonienne en cours de création", "Accueillera Bitixe"],
  },
  ndf: {
    id: "ndf",
    name: "NDF",
    kind: "Non défini",
    facts: ["Applications dont l’entité n’est pas encore définie", "NotiaNote Éducation, Fuel Tracker et ProbaGoal"],
  },
  notianote: {
    id: "notianote",
    name: "NotiaNote",
    kind: "Produit",
    logo: NN,
    facts: [
      "La vie scolaire dans une seule appli",
      "Deux offres dans Shai Company France SAS : l’application et l’IA Notia",
    ],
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
  { href: "/privacy", label: "Confidentialité" },
  { href: "/cgu", label: "CGU" },
] as const;

export const appLegal = [
  { name: "NotiaNote", links: [{ href: "/notianote/privacy", label: "Confidentialité" }, { href: "/notianote/cgu", label: "CGU" }] },
  { name: "Left to Live", links: [{ href: "/left-to-live/privacy", label: "Confidentialité" }, { href: "/left-to-live/cgu", label: "CGU" }] },
] as const;
