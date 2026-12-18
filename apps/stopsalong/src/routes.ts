export const locales = {
  en: { lang: 'en', label: 'English' },
  fr: { lang: 'fr', label: 'Français' },
  'zh-hant': { lang: 'zh-Hant', label: '繁體中文' },
} as const;

export type Locale = keyof typeof locales;
export const localeKeys = Object.keys(locales) as Locale[];
export const pages = ['home', 'privacy', 'support'] as const;
export type Page = (typeof pages)[number];

export function pagePath(locale: Locale, page: Page) {
  return page === 'home' ? `/${locale}/` : `/${locale}/${page}/`;
}
