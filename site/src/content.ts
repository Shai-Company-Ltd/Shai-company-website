import type { Shape } from "./plates";

export type AppEntry = {
  id: string;
  index: string;
  name: string;
  shape: Shape;
  /** Adresse publique connue. Absente si elle n’a pas été fournie. */
  href?: string;
  hrefLabel?: string;
  summary: string;
};

/**
 * Seuls les faits donnés pour cette refonte sont affirmés.
 * Les descriptions manquantes restent neutres et sont marquées TODO.
 */
export const apps: readonly AppEntry[] = [
  {
    id: "notianote",
    index: "01",
    name: "NotiaNote",
    shape: "rules",
    href: "https://notianote.fr",
    hrefLabel: "notianote.fr",
    // TODO: description produit non fournie — texte neutre provisoire.
    summary:
      "Application éditée par Shai Company. La description détaillée n’est pas encore rédigée.",
  },
  {
    id: "bitixe",
    index: "02",
    name: "Bitixe",
    shape: "ticks",
    href: "https://app.bitixe.com",
    hrefLabel: "app.bitixe.com",
    summary: "Application de trading crypto éditée par Shai Company.",
  },
  {
    id: "fuel-tracker",
    index: "03",
    name: "Fuel Tracker",
    shape: "rings",
    href: "https://fueltracker.fr",
    hrefLabel: "fueltracker.fr",
    // TODO: description produit non fournie — texte neutre provisoire.
    summary:
      "Application éditée par Shai Company. La description détaillée n’est pas encore rédigée.",
  },
  {
    id: "left-to-live",
    index: "04",
    name: "Left to Live",
    shape: "slope",
    // TODO: ni description ni adresse publique n’ont été fournies.
    summary:
      "Application éditée par Shai Company. La description détaillée n’est pas encore rédigée.",
  },
  {
    id: "love-map",
    index: "05",
    name: "Love Map",
    shape: "discs",
    // TODO: ni description ni adresse publique n’ont été fournies.
    summary:
      "Application éditée par Shai Company. La description détaillée n’est pas encore rédigée.",
  },
  {
    id: "un-jour-un-fait",
    index: "06",
    name: "1 jour 1 fait",
    shape: "cells",
    // TODO: ni description ni adresse publique n’ont été fournies.
    summary:
      "Application éditée par Shai Company. La description détaillée n’est pas encore rédigée.",
  },
  {
    id: "probagoal",
    index: "07",
    name: "ProbaGoal",
    shape: "arc",
    href: "https://probagoal.com",
    hrefLabel: "probagoal.com",
    // TODO: description produit non fournie — texte neutre provisoire.
    summary:
      "Application éditée par Shai Company. La description détaillée n’est pas encore rédigée.",
  },
];

/** Adresse déjà publiée sur la page de maintenance et les pages légales. */
export const contactEmail = "contact@shaicompany.com";

export const siteLegal = [
  { href: "/privacy", label: "Confidentialité" },
  { href: "/cgu", label: "CGU" },
] as const;

export const appLegal = [
  {
    name: "NotiaNote",
    links: [
      { href: "/notianote/privacy", label: "Confidentialité" },
      { href: "/notianote/cgu", label: "CGU" },
    ],
  },
  {
    name: "Left to Live",
    links: [
      { href: "/left-to-live/privacy", label: "Confidentialité" },
      { href: "/left-to-live/cgu", label: "CGU" },
    ],
  },
  {
    name: "Love Map",
    links: [
      { href: "/love-map/privacy", label: "Confidentialité" },
      { href: "/love-map/cgu", label: "CGU" },
    ],
  },
  {
    name: "Fuel Tracker",
    links: [
      { href: "/fuel-tracker/privacy", label: "Confidentialité" },
      { href: "/fuel-tracker/cgu", label: "CGU" },
    ],
  },
  {
    name: "1 jour 1 fait",
    links: [
      { href: "/1jour1fait/confidentialite", label: "Confidentialité" },
      { href: "/1jour1fait/privacy", label: "Privacy (anglais)" },
    ],
  },
] as const;
