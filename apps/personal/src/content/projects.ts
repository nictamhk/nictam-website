import { text, type Localized } from './portfolio';

export const categories = {
  data: text('Data Science', 'Science des données', '資料科學'),
  geospatial: text('Geospatial Analytics', 'Analyse géospatiale', '地理空間分析'),
  applications: text('Applications', 'Applications', '應用程式'),
  research: text('Research', 'Recherche', '研究'),
  writing: text('Writing', 'Écriture', '寫作'),
};

type Category = keyof typeof categories;

interface Project {
  id: string;
  title: Localized;
  description: Localized;
  categories: Category[];
  technologies?: string[];
  date?: string;
  dateLabel?: Localized;
  status?: Localized;
  link?: { href: string; label: Localized; language?: string };
  additionalLinks?: { href: string; label: Localized; language: string }[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'stops-along',
    title: text('Stops Along', 'Arrêts en chemin', '站站行'),
    description: text(
      'An independent iOS app that brings transit-style stops and announcements to personal journeys. Its development combines route building, spatial data and location-aware audio.',
      'Une application iOS indépendante qui transpose les arrêts et annonces du transport collectif aux trajets personnels. Son développement associe la création d’itinéraires, les données spatiales et les annonces géolocalisées.',
      '一款獨立開發的 iOS 應用程式，將公共交通的停站及報站體驗帶到個人旅程，結合路線規劃、空間資料及定位語音提示。',
    ),
    categories: ['geospatial', 'applications'],
    technologies: ['Swift', 'MapKit', 'OpenStreetMap', 'SQLite'],
    date: '2026-12',
    dateLabel: text('Dec 2026 update', 'Point de déc. 2026', '2026 年 12 月更新'),
    status: text('In release preparation', 'En préparation', '籌備推出'),
    link: { href: 'https://stopsalong.nictam.com', label: text('App website', 'Site de l’application', '應用程式網站') },
    featured: true,
  },
  {
    id: 'census-data-evolution',
    title: text('Census Data Evolution', 'Évolution des données du recensement', '人口普查資料演變'),
    description: text(
      'Explores how census tract boundaries change and how geographic harmonization can make demographic comparisons across years more meaningful.',
      'Une exploration de l’évolution des limites des secteurs de recensement et du rôle de l’harmonisation géographique dans les comparaisons démographiques dans le temps.',
      '研究人口普查區邊界如何演變，並探討如何透過地理區劃調和改善跨年份的人口比較。',
    ),
    categories: ['data', 'geospatial', 'research'],
    technologies: ['Python', 'GeoPandas', 'QGIS'],
    featured: true,
  },
  {
    id: 'travel-dashboard',
    title: text('Travel Dashboard', 'Tableau de bord des voyages', '旅遊地圖儀表板'),
    description: text(
      'An exploration of travel across Canada through maps and interactive views of geographic coverage.',
      'Une exploration des voyages au Canada à travers des cartes et des visualisations interactives de la couverture géographique.',
      '運用地圖及互動視覺化探索加拿大旅遊足跡與地理覆蓋範圍。',
    ),
    categories: ['geospatial', 'applications'],
    status: text('Under development', 'En développement', '開發中'),
    featured: true,
  },
  {
    id: 'weather-observatory',
    title: text('Personal Weather Observatory', 'Observatoire météo personnel', '個人氣象觀測站'),
    description: text(
      'Collects local temperature, wind, precipitation and other weather measurements for exploratory time series analysis and future forecasting research.',
      'Collecte des mesures locales de température, de vent, de précipitations et d’autres variables pour l’analyse exploratoire de séries et de futurs travaux sur la prévision.',
      '收集本地氣溫、風、降水等氣象資料，用於探索性時間序列分析及未來的天氣預報研究。',
    ),
    categories: ['data', 'research'],
    date: '2026-12',
    dateLabel: text('Dec 2026 update', 'Point de déc. 2026', '2026 年 12 月更新'),
    status: text('Collecting observations', 'Collecte en cours', '持續收集觀測資料'),
    featured: true,
  },
  {
    id: 'canadian-atlas',
    title: text('The Canadian Atlas', 'The Canadian Atlas', 'The Canadian Atlas'),
    description: text(
      'An independent publication about Canadian geography, transportation networks and the built environment, told through field observations, maps and research.',
      'Une publication indépendante sur la géographie canadienne, les réseaux de transport et le cadre bâti, à partir d’observations de terrain, de cartes et de recherches.',
      '獨立刊物，透過實地觀察、地圖及研究，探索加拿大地理、交通網絡與建成環境。',
    ),
    categories: ['writing', 'geospatial'],
    link: { href: 'https://roadgaau.substack.com', label: text('Read on Substack', 'Lire sur Substack', '在 Substack 閱讀'), language: 'zh' },
    additionalLinks: [
      { href: 'https://canadianroadgeek.substack.com', label: text('Read on Substack', 'Lire sur Substack', '在 Substack 閱讀'), language: 'en' },
    ],
    featured: true,
  },
  {
    id: 'wildfire-modelling',
    title: text('Wildfire modelling', 'Modélisation des feux de végétation', '山火建模'),
    description: text(
      'A University of Hong Kong data science capstone exploring how weather conditions can inform models of wildfire occurrence and spread.',
      'Un projet de fin d’études en science des données à l’Université de Hong Kong sur l’apport des conditions météorologiques à la modélisation du déclenchement et de la propagation des feux de végétation.',
      '香港大學資料科學畢業專題，探討如何利用氣象條件建立山火發生及蔓延模型。',
    ),
    categories: ['data', 'geospatial', 'research'],
    technologies: ['Python', 'TensorFlow', 'Google Earth Engine', 'SQLite'],
    date: '2022',
    status: text('Academic capstone', 'Projet de fin d’études', '畢業專題'),
  },
];
