import type { Locale, Page } from '../routes';

type PageCopy = {
  label: string;
  title: string;
  description: string;
  body: string;
};

type LocaleCopy = {
  appName: string;
  skip: string;
  navigation: string;
  language: string;
  pages: Record<Page, PageCopy>;
};

export const content: Record<Locale, LocaleCopy> = {
  en: {
    appName: 'Stops Along',
    skip: 'Skip to content',
    navigation: 'Main navigation',
    language: 'Language',
    pages: {
      home: {
        label: 'Home',
        title: 'Stops Along',
        description: 'The official website for the Stops Along app.',
        body: 'App information will be available here.',
      },
      privacy: {
        label: 'Privacy',
        title: 'Privacy policy',
        description: 'Privacy policy page for the Stops Along app.',
        body: 'The privacy policy will be published here.',
      },
      support: {
        label: 'Support',
        title: 'Support',
        description: 'Support page for the Stops Along app.',
        body: 'Help and support information will be published here.',
      },
    },
  },
  fr: {
    appName: 'Stops Along',
    skip: 'Aller au contenu',
    navigation: 'Navigation principale',
    language: 'Langue',
    pages: {
      home: {
        label: 'Accueil',
        title: 'Stops Along',
        description: 'Le site officiel de l’application Stops Along.',
        body: 'Les informations sur l’application seront disponibles ici.',
      },
      privacy: {
        label: 'Confidentialité',
        title: 'Politique de confidentialité',
        description: 'Page de la politique de confidentialité de l’application Stops Along.',
        body: 'La politique de confidentialité sera publiée ici.',
      },
      support: {
        label: 'Assistance',
        title: 'Assistance',
        description: 'Page d’assistance de l’application Stops Along.',
        body: 'Les ressources d’aide et d’assistance seront publiées ici.',
      },
    },
  },
  'zh-hk': {
    appName: 'Stops Along',
    skip: '跳至主要內容',
    navigation: '主選單',
    language: '語言',
    pages: {
      home: {
        label: '首頁',
        title: 'Stops Along',
        description: 'Stops Along 應用程式的官方網站。',
        body: '應用程式資料將於此處公佈。',
      },
      privacy: {
        label: '私隱',
        title: '私隱政策',
        description: 'Stops Along 應用程式的私隱政策頁面。',
        body: '私隱政策將於此處公佈。',
      },
      support: {
        label: '支援',
        title: '支援',
        description: 'Stops Along 應用程式的支援頁面。',
        body: '協助及支援資料將於此處公佈。',
      },
    },
  },
};
