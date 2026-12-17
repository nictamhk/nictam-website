export const locales = {
  en: { lang: 'en', label: 'English', path: '/' },
  fr: { lang: 'fr', label: 'Français', path: '/fr/' },
  'zh-hk': { lang: 'zh-HK', label: '繁體中文', path: '/zh-hk/' },
} as const;

export type Locale = keyof typeof locales;
