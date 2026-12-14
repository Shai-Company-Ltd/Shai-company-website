/**
 * Contenu du site. Chaque fait vient d’une source citée en commentaire :
 * pages légales du dépôt (legal/), shaicompany.com/cgu, les sites des apps,
 * shai.biz, ou ce que Shaï a dit lui-même.
 */

export type AppEntry = {
  id: string;
  name: string;
  logo?: string;
  /** Couleur dominante du logo, utilisée pour la trame au survol. */
  tint: string;
  line: string;
  detail: string;
  status: string;
  href?: string;
  hrefLabel?: string;
  /** Rattachement dans le schéma : la SAS française ou le groupe. */
  entity: "sas" | "groupe";
};

export const apps: readonly AppEntry[] = [
  {
    id: "notianote",
    name: "NotiaNote",
    logo: "/apps/notianote.png",
    tint: "#8f6bff",
    // notianote.fr
    line: "La vie scolaire dans une seule appli",
    detail:
      "Notes, emploi du temps, devoirs et messages. Se connecte à Pronote, ÉcoleDirecte, Skolengo et aux autres services de l’établissement.",
    status: "iPhone, Android, web",
    href: "https://notianote.fr",
    hrefLabel: "notianote.fr",
    entity: "sas",
  },
  {
    id: "notianote-education",
    name: "NotiaNote Éducation",
    logo: "/apps/notianote.png",
    tint: "#6d7bff",
    // notianote.fr, rubrique « Établissements scolaires »
    line: "NotiaNote pour les établissements",
    detail: "L’offre NotiaNote destinée aux établissements scolaires.",
    status: "Établissements",
    href: "https://notianote.fr",
    hrefLabel: "notianote.fr",
    entity: "sas",
  },
  {
    id: "left-to-live",
    name: "Left to Live",
    logo: "/apps/left-to-live.png",
    tint: "#ff4d6d",
    // shai.biz
    line: "Le compte à rebours de tes battements de cœur",
    detail: "Sur iPhone et Apple Watch. Sortie le 20 août 2026.",
    status: "App Store",
    entity: "sas",
  },
  {
    id: "bitixe",
    name: "Bitixe",
    logo: "/apps/bitixe.svg",
    tint: "#0167f8",
    // bitixe.com (manifest)
    line: "Trader les cryptos, simplement",
    detail: "Avec un compte qui vous appartient. Lancement le 8 décembre 2026.",
    status: "Web",
    href: "https://app.bitixe.com",
    hrefLabel: "app.bitixe.com",
    entity: "groupe",
  },
  {
    id: "fuel-tracker",
    name: "Fuel Tracker",
    logo: "/apps/fuel-tracker.png",
    tint: "#3ccf4e",
    // fueltracker.fr, dépôt Fuel-Tracker
    line: "Le prix des carburants autour de vous",
    detail: "Stations, prix des carburants et bornes de recharge. Sur l’App Store depuis le 19 novembre 2026.",
    status: "App Store, web",
    href: "https://fueltracker.fr",
    hrefLabel: "fueltracker.fr",
    entity: "groupe",
  },
  {
    id: "probagoal",
    name: "ProbaGoal",
    logo: "/apps/probagoal.png",
    tint: "#e8e8f0",
    // probagoal.com
    line: "Les probabilités d’un match, calculées sur l’historique",
    detail: "Domicile, nul ou extérieur, à partir des résultats réels. Ni conseil de bookmaker, ni site de paris.",
    status: "Web",
    href: "https://probagoal.com",
    hrefLabel: "probagoal.com",
    entity: "groupe",
  },
  {
    id: "love-map",
    name: "Love Map",
    logo: "/apps/love-map.png",
    tint: "#e05cf0",
    // mémoire de projet, shai.biz (« En cours »)
    line: "Une carte privée de souvenirs, partagée entre amis",
    detail: "Lieux, notes, photos et groupes.",
    status: "En cours",
    entity: "groupe",
  },
  {
    id: "1jour1fait",
    name: "1 jour 1 fait",
    logo: "/apps/1jour1fait.png",
    tint: "#f2b233",
    // dépôt 1jour1fait, legal/1jour1fait
    line: "Un fait de culture générale par jour",
    detail: "Application mobile avec quiz, favoris et archives.",
    status: "Mobile",
    entity: "groupe",
  },
  {
    id: "autotracker",
    name: "AutoTracker",
    tint: "#9aa3ff",
    // autotracker.fr
    line: "Le rapport d’historique d’un véhicule",
    detail: "Dans la même famille que Fuel Tracker.",
    status: "Arrive bientôt",
    href: "https://autotracker.fr",
    hrefLabel: "autotracker.fr",
    entity: "groupe",
  },
];

export type Entity = {
  id: string;
  name: string;
  kind: string;
  facts: string[];
  source: string;
};

export const entities: Record<"holding" | "sas" | "participation", Entity> = {
  holding: {
    id: "holding",
    name: "Shai Company ltd.",
    kind: "Holding",
    facts: [
      "Société d’investissement et d’innovation technologique",
      "Enregistrée aux Bahamas",
      "Édite et gère les applications du groupe",
    ],
    source: "CGU de shaicompany.com",
  },
  sas: {
    id: "sas",
    name: "Shai Company France SAS",
    kind: "Société française",
    facts: [
      "Détient une participation de 50 %",
      "Fournit des services comme NotiaNote, NotiaNote Éducation et Left to Live",
    ],
    source: "Shaï",
  },
  participation: {
    id: "participation",
    // TODO : nom de la société détenue à 50 % non communiqué.
    name: "Participation",
    kind: "50 %",
    facts: ["Société détenue à 50 % par Shai Company France SAS"],
    source: "Shaï",
  },
};

export const contactEmail = "contact@shaicompany.com";

export const siteLegal = [
  { href: "/privacy", label: "Confidentialité" },
  { href: "/cgu", label: "CGU" },
] as const;

export const appLegal = [
  { name: "NotiaNote", links: [{ href: "/notianote/privacy", label: "Confidentialité" }, { href: "/notianote/cgu", label: "CGU" }] },
  { name: "Left to Live", links: [{ href: "/left-to-live/privacy", label: "Confidentialité" }, { href: "/left-to-live/cgu", label: "CGU" }] },
  { name: "Love Map", links: [{ href: "/love-map/privacy", label: "Confidentialité" }, { href: "/love-map/cgu", label: "CGU" }] },
  { name: "1 jour 1 fait", links: [{ href: "/1jour1fait/confidentialite", label: "Confidentialité" }, { href: "/1jour1fait/privacy", label: "Privacy" }] },
] as const;
