import type { Locale } from '../locales';

export const sectionIds = ['experience', 'education', 'skills', 'projects', 'publications', 'contact'] as const;

type Entry = {
  title: string;
  detail?: string;
  href?: string;
};

type Section = {
  title: string;
  empty: string;
  entries?: Entry[];
};

type Portfolio = {
  title: string;
  description: string;
  introduction: string;
  cv?: { label: string; href: string };
  skip: string;
  language: string;
  contents: string;
  sections: Record<(typeof sectionIds)[number], Section>;
};

export const portfolio: Record<Locale, Portfolio> = {
  en: {
    title: 'Professional portfolio',
    description: 'Professional experience, education, technical skills, selected projects, publications and contact information.',
    introduction: 'This portfolio will bring together my professional background and selected work.',
    skip: 'Skip to content',
    language: 'Language',
    contents: 'On this page',
    sections: {
      experience: { title: 'Experience', empty: 'Professional experience will be added here.' },
      education: { title: 'Education', empty: 'Education details will be added here.' },
      skills: { title: 'Technical skills', empty: 'Technical skills will be added here.' },
      projects: { title: 'Selected projects', empty: 'Selected projects will be added here.' },
      publications: { title: 'Publications', empty: 'Publications will be listed here.' },
      contact: { title: 'Contact', empty: 'Contact details will be added here.' },
    },
  },
  fr: {
    title: 'Portfolio professionnel',
    description: 'Expérience, formation, compétences techniques, projets sélectionnés, publications et coordonnées.',
    introduction: 'Ce portfolio présentera mon parcours professionnel et une sélection de mes travaux.',
    skip: 'Aller au contenu',
    language: 'Langue',
    contents: 'Sur cette page',
    sections: {
      experience: { title: 'Expérience', empty: 'Les expériences professionnelles seront présentées ici.' },
      education: { title: 'Formation', empty: 'Le parcours de formation sera présenté ici.' },
      skills: { title: 'Compétences techniques', empty: 'Les compétences techniques seront présentées ici.' },
      projects: { title: 'Projets sélectionnés', empty: 'Une sélection de projets sera présentée ici.' },
      publications: { title: 'Publications', empty: 'Les publications seront répertoriées ici.' },
      contact: { title: 'Contact', empty: 'Les coordonnées seront indiquées ici.' },
    },
  },
  'zh-hk': {
    title: '專業履歷',
    description: '專業經驗、學歷、技術技能、精選項目、出版成果及聯絡資料。',
    introduction: '這個網站將介紹我的專業背景及精選作品。',
    skip: '跳至主要內容',
    language: '語言',
    contents: '本頁目錄',
    sections: {
      experience: { title: '專業經驗', empty: '專業經驗將於此處公佈。' },
      education: { title: '學歷', empty: '學歷資料將於此處公佈。' },
      skills: { title: '技術技能', empty: '技術技能將於此處公佈。' },
      projects: { title: '精選項目', empty: '精選項目將於此處展示。' },
      publications: { title: '出版成果', empty: '出版成果將於此處列出。' },
      contact: { title: '聯絡', empty: '聯絡資料將於此處公佈。' },
    },
  },
};
