export const languages = {
  de: 'Deutsch',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'de';

/** Section anchor IDs per language (English IDs on the English site). */
export const sectionIds = {
  de: {
    about: 'ueber-mich',
    approach: 'ansatz',
    services: 'angebote',
    processCost: 'ablauf-kosten',
    contact: 'kontakt',
    room: 'praxis',
  },
  en: {
    about: 'about',
    approach: 'approach',
    services: 'services',
    processCost: 'process-fees',
    contact: 'contact',
    room: 'practice',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type SectionKey = keyof (typeof sectionIds)['de'];

/** Short UI strings used inside components. */
export const ui = {
  de: {
    'nav.about': 'Über mich',
    'nav.services': 'Angebote',
    'nav.processCost': 'Ablauf & Kosten',
    'nav.contact': 'Kontakt',
    'nav.openMenu': 'Menü öffnen',
    'nav.closeMenu': 'Menü schließen',
    'nav.langSwitch': 'Sprache wählen',
    'about.eyebrow': 'Über mich',
    'about.photoAlt': 'Portrait von Dr. Manuel Mennig',
    'about.education': 'Ausbildung',
    'about.training': 'Fortbildungen',
    'about.vitaCta': 'Vollständige Vita',
    'contact.email': 'E-Mail',
    'contact.emailAria': 'E-Mail senden',
    'contact.phone': 'Telefon',
    'contact.phoneAria': 'Anrufen',
    'contact.address': 'Adresse',
    'contact.addressAria': 'Adresse auf Karte öffnen',
    'room.alt': 'Therapieraum der Praxis Dr. Manuel Mennig in Berlin',
    'footer.rights': 'Alle Rechte vorbehalten.',
    'footer.imprint': 'Impressum',
    'footer.privacy': 'Datenschutz',
  },
  en: {
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.processCost': 'Process & Fees',
    'nav.contact': 'Contact',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'nav.langSwitch': 'Choose language',
    'about.eyebrow': 'About me',
    'about.photoAlt': 'Portrait of Dr. Manuel Mennig',
    'about.education': 'Education',
    'about.training': 'Further training',
    'about.vitaCta': 'Full CV',
    'contact.email': 'Email',
    'contact.emailAria': 'Send email',
    'contact.phone': 'Phone',
    'contact.phoneAria': 'Call',
    'contact.address': 'Address',
    'contact.addressAria': 'Open address on map',
    'room.alt': 'Therapy room of Dr. Manuel Mennig’s practice in Berlin',
    'footer.rights': 'All rights reserved.',
    'footer.imprint': 'Legal Notice (German)',
    'footer.privacy': 'Privacy Policy (German)',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['de'];

export function getLang(locale: string | undefined): Lang {
  return locale && locale in languages ? (locale as Lang) : defaultLang;
}

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Prefix a site-internal path with the language segment (none for German). */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Strip a language prefix from a pathname, returning the German base path. */
export function stripLangPrefix(pathname: string): string {
  for (const lang of Object.keys(languages) as Lang[]) {
    if (lang === defaultLang) continue;
    if (pathname === `/${lang}` || pathname === `/${lang}/`) return '/';
    if (pathname.startsWith(`/${lang}/`)) {
      return pathname.slice(lang.length + 1);
    }
  }
  return pathname;
}

/** Pages that exist in every language (German base paths, no trailing slash). */
export const translatedPaths = ['/', '/vita'];

export function hasTranslation(basePath: string): boolean {
  const normalized =
    basePath.length > 1 ? basePath.replace(/\/$/, '') : basePath;
  return translatedPaths.includes(normalized);
}
