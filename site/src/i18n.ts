export type Lang = "fr" | "en" | "es" | "de";
export type Localized<T = string> = Record<Lang, T>;

export const LANGS: readonly Lang[] = ["fr", "en", "es", "de"];
const STORAGE_KEY = "shai-lang";

export const isLang = (v: string | null | undefined): v is Lang =>
  v === "fr" || v === "en" || v === "es" || v === "de";

export type UiStrings = {
  pageTitle: string;
  skip: string;
  brandAria: string;
  langAria: string;
  heroLede: string;
  heroBtnApps: string;
  heroLinkStructure: string;
  orgEyebrow: string;
  orgTitle: string;
  orgSub: string;
  pfEyebrow: string;
  pfTitle: string;
  contactEyebrow: string;
  contactTitle: string;
  footerTag: string;
  footerNavAria: string;
  footerApps: string;
  footerAppLegal: string;
  legalPrivacy: string;
  legalTerms: string;
  inDevelopment: string;
};

export const ui: Record<Lang, UiStrings> = {
  fr: {
    pageTitle: "Shai Company — Applications",
    skip: "Aller au contenu",
    brandAria: "Shai Company, haut de page",
    langAria: "Choisir la langue",
    heroLede: "Groupe d’applications international : des applications du quotidien, de la vie scolaire au trading crypto.",
    heroBtnApps: "Voir les applications",
    heroLinkStructure: "Voir l’organisation",
    orgEyebrow: "01 · Organisation",
    orgTitle: "Organisation du groupe",
    orgSub: "Sélectionnez un élément pour voir son rattachement.",
    pfEyebrow: "02 · Portefeuille",
    pfTitle: "Les applications du groupe",
    contactEyebrow: "03 · Contact",
    contactTitle: "Une question sur une application ou sur le groupe",
    footerTag: "Groupe d’applications international.",
    footerNavAria: "Liens du pied de page",
    footerApps: "Applications",
    footerAppLegal: "Mentions par application",
    legalPrivacy: "Confidentialité",
    legalTerms: "CGU",
    inDevelopment: "En construction",
  },
  en: {
    pageTitle: "Shai Company — Applications",
    skip: "Skip to content",
    brandAria: "Shai Company, back to top",
    langAria: "Choose language",
    heroLede: "International application group: everyday apps, from school life to crypto trading.",
    heroBtnApps: "View applications",
    heroLinkStructure: "View organisation",
    orgEyebrow: "01 · Organisation",
    orgTitle: "Group organisation",
    orgSub: "Select an item to see how it fits in the group.",
    pfEyebrow: "02 · Portfolio",
    pfTitle: "Group applications",
    contactEyebrow: "03 · Contact",
    contactTitle: "A question about an application or the group",
    footerTag: "International application group.",
    footerNavAria: "Footer links",
    footerApps: "Applications",
    footerAppLegal: "Legal notices by app",
    legalPrivacy: "Privacy",
    legalTerms: "Terms",
    inDevelopment: "In development",
  },
  es: {
    pageTitle: "Shai Company — Aplicaciones",
    skip: "Ir al contenido",
    brandAria: "Shai Company, volver arriba",
    langAria: "Elegir idioma",
    heroLede: "Grupo internacional de aplicaciones: apps para el día a día, de la vida escolar al trading cripto.",
    heroBtnApps: "Ver las aplicaciones",
    heroLinkStructure: "Ver la organización",
    orgEyebrow: "01 · Organización",
    orgTitle: "Organización del grupo",
    orgSub: "Selecciona un elemento para ver su vinculación.",
    pfEyebrow: "02 · Cartera",
    pfTitle: "Las aplicaciones del grupo",
    contactEyebrow: "03 · Contacto",
    contactTitle: "Una pregunta sobre una aplicación o sobre el grupo",
    footerTag: "Grupo internacional de aplicaciones.",
    footerNavAria: "Enlaces del pie de página",
    footerApps: "Aplicaciones",
    footerAppLegal: "Avisos legales por aplicación",
    legalPrivacy: "Privacidad",
    legalTerms: "Condiciones",
    inDevelopment: "En construcción",
  },
  de: {
    pageTitle: "Shai Company — Anwendungen",
    skip: "Zum Inhalt springen",
    brandAria: "Shai Company, nach oben",
    langAria: "Sprache wählen",
    heroLede: "Internationale Anwendungsgruppe: Apps für den Alltag, vom Schulalltag bis zum Krypto-Trading.",
    heroBtnApps: "Anwendungen ansehen",
    heroLinkStructure: "Organisation ansehen",
    orgEyebrow: "01 · Organisation",
    orgTitle: "Organisation der Gruppe",
    orgSub: "Wählen Sie ein Element, um seine Zuordnung zu sehen.",
    pfEyebrow: "02 · Portfolio",
    pfTitle: "Die Anwendungen der Gruppe",
    contactEyebrow: "03 · Kontakt",
    contactTitle: "Eine Frage zu einer Anwendung oder zur Gruppe",
    footerTag: "Internationale Anwendungsgruppe.",
    footerNavAria: "Fußzeilen-Links",
    footerApps: "Anwendungen",
    footerAppLegal: "Rechtliches je Anwendung",
    legalPrivacy: "Datenschutz",
    legalTerms: "AGB",
    inDevelopment: "In Entwicklung",
  },
};

export function fromNavigator(): Lang {
  const list = navigator.languages?.length ? navigator.languages : [navigator.language || "fr"];
  for (const raw of list) {
    const code = raw.toLowerCase().slice(0, 2);
    if (isLang(code)) return code;
  }
  return "fr";
}

export function getInitialLang(): { lang: Lang; explicit: boolean } {
  const param = new URLSearchParams(location.search).get("lang")?.toLowerCase();
  if (isLang(param)) return { lang: param, explicit: true };
  try {
    const stored = localStorage.getItem(STORAGE_KEY)?.toLowerCase();
    if (isLang(stored)) return { lang: stored, explicit: true };
  } catch {
    // localStorage indisponible
  }
  return { lang: fromNavigator(), explicit: false };
}

export function saveLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // localStorage indisponible
  }
}

const FR_COUNTRIES = new Set([
  "FR", "BE", "LU", "MC", "AD", "GF", "GP", "MQ", "RE", "YT", "NC", "PF", "PM", "WF", "BL", "MF",
  "HT", "SN", "CI", "CM", "MG", "ML", "BF", "NE", "TG", "BJ", "GA", "CG", "CD", "DJ", "KM", "MU",
  "SC", "TN", "DZ", "MA",
]);
const DE_COUNTRIES = new Set(["DE", "AT", "LI"]);
const ES_COUNTRIES = new Set([
  "ES", "MX", "AR", "CO", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO", "HN", "PY", "SV", "NI",
  "CR", "PA", "UY", "PR", "GQ",
]);

export function countryToLang(country: string): Lang {
  const cc = country.toUpperCase();
  if (cc === "CH") {
    const nav = (navigator.language || "").toLowerCase().slice(0, 2);
    if (nav === "de" || nav === "fr" || nav === "en") return nav;
    return "fr";
  }
  if (FR_COUNTRIES.has(cc)) return "fr";
  if (DE_COUNTRIES.has(cc)) return "de";
  if (ES_COUNTRIES.has(cc)) return "es";
  return "en";
}

export async function detectLangByIp(timeoutMs = 2000): Promise<Lang | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch("https://api.country.is/", { signal: ctrl.signal });
    if (!res.ok) return null;
    const data = (await res.json()) as { country?: string };
    if (typeof data.country === "string" && data.country.length === 2) {
      return countryToLang(data.country);
    }
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
