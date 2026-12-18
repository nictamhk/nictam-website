import type { Locale } from '../locales';

export type Localized = Record<Locale, string>;

export function text(en: string, fr: string, zhHK: string): Localized {
  return { en, fr, 'zh-hk': zhHK };
}

type Profile = {
  name: string;
  email: string;
  github: string;
  cv?: { href: string };
};

export const profile: Profile = {
  name: 'Nicholas Tam',
  email: 'nicholas@nictam.com',
  github: 'https://github.com/nictamhk',
};

export const introduction = {
  location: text('Ottawa, Canada', 'Ottawa, Canada', '加拿大渥太華'),
  positioning: text('Data science · Geospatial analytics · Applied research', 'Science des données · Analyse géospatiale · Recherche appliquée', '資料科學 · 地理空間分析 · 應用研究'),
  lead: text(
    'I work at the intersection of data science, statistics and geography.',
    'Mon travail se situe au croisement de la science des données, de la statistique et de la géographie.',
    '我的工作結合資料科學、統計學與地理學。',
  ),
  summary: text(
    'I build analytical tools and explore how spatial and environmental data can help us understand the places we live in.',
    'Je crée des outils d’analyse et j’explore comment les données spatiales et environnementales éclairent les lieux où nous vivons.',
    '我開發分析工具，探索如何運用空間及環境資料，更深入理解我們生活的地方。',
  ),
  about: text(
    'I’m a data and research professional with a background in public sector statistics and applied machine learning. My work has included survey and administrative data, natural language processing, industrial predictive maintenance and Python applications.',
    'Je travaille en analyse de données et en recherche, avec une expérience en statistique du secteur public et en apprentissage automatique appliqué. Mes travaux ont porté sur les données d’enquête et administratives, le traitement automatique des langues, la maintenance prédictive industrielle et les applications Python.',
    '我從事資料分析和研究，具備公共部門統計及應用機器學習經驗。工作範疇包括調查及行政資料、自然語言處理、工業預測性維護，以及 Python 應用程式。',
  ),
  interests: text(
    'Outside work, I enjoy exploring Canada by road, observing local weather and writing about how transport and geography shape places.',
    'En dehors du travail, j’aime parcourir le Canada par la route, observer la météo locale et écrire sur la façon dont les transports et la géographie façonnent les lieux.',
    '工作以外，我喜歡自駕探索加拿大、觀察本地天氣，並撰文探討交通與地理如何塑造各地面貌。',
  ),
};

export const experience = [
  {
    field: text('Public sector statistics · Ottawa', 'Statistique du secteur public · Ottawa', '公共部門統計 · 渥太華'),
    title: text('Statistical data science', 'Science des données statistiques', '統計資料科學'),
    description: text(
      'Developed tools for statistical processing, workflow monitoring and operational reporting. Applied natural language processing and statistical modelling to survey and administrative data.',
      'Développement d’outils de traitement statistique, de suivi des processus et de production de rapports. Application du traitement automatique des langues et de la modélisation statistique aux données d’enquête et administratives.',
      '開發統計處理、流程監察及營運報告工具，並運用自然語言處理和統計建模分析調查及行政資料。',
    ),
  },
  {
    field: text('Applied AI research · Hong Kong', 'Recherche en IA appliquée · Hong Kong', '應用人工智能研究 · 香港'),
    title: text('Industrial predictive maintenance', 'Maintenance prédictive industrielle', '工業預測性維護'),
    description: text(
      'Worked on industrial anomaly detection and equipment failure prediction with TensorFlow, and investigated logistics bottlenecks through process mining.',
      'Travaux sur la détection d’anomalies et la prévision de pannes avec TensorFlow, ainsi que sur les goulots d’étranglement logistiques par l’exploration de processus.',
      '使用 TensorFlow 研究工業異常偵測和設備故障預測，並以流程探勘分析物流樽頸。',
    ),
  },
  {
    field: text('Public sector statistics · Ottawa', 'Statistique du secteur public · Ottawa', '公共部門統計 · 渥太華'),
    title: text('Price data research and automation', 'Recherche et automatisation des données sur les prix', '價格資料研究與自動化'),
    description: text(
      'Supported the preparation and automated classification of online clothing price observations using support vector machines.',
      'Préparation et classification automatisée de relevés en ligne de prix de vêtements à l’aide de machines à vecteurs de support.',
      '協助整理網上服裝價格觀測資料，並利用支援向量機進行自動分類。',
    ),
  },
];

export const education = [
  {
    year: '2022',
    institution: text('The University of Hong Kong', 'Université de Hong Kong', '香港大學'),
    qualification: text('Master of Data Science', 'Maîtrise en science des données', '資料科學碩士'),
    description: text('Statistical modelling, machine learning, time series and spatial data analysis.', 'Modélisation statistique, apprentissage automatique, séries chronologiques et analyse spatiale.', '統計建模、機器學習、時間序列及空間資料分析。'),
  },
  {
    year: '2017',
    institution: text('University of Waterloo', 'Université de Waterloo', '滑鐵盧大學'),
    qualification: text('Bachelor of Mathematics', 'Baccalauréat en mathématiques', '數學學士'),
    description: text('Majors in Actuarial Science and Statistics, with a Finance option and a Computer Science minor in the co-operative program.', 'Majeures en actuariat et en statistique, option en finance et mineure en informatique, en régime coopératif.', '合作教育課程，主修精算科學及統計學，金融選修方向，副修電腦科學。'),
  },
];

export const skills = [
  { title: text('Programming & automation', 'Programmation et automatisation', '程式設計與自動化'), tools: 'Python, SQL, R, SAS, Oracle, Git' },
  { title: text('Statistics & machine learning', 'Statistique et apprentissage automatique', '統計與機器學習'), tools: text('Predictive modelling, time series, GLMs, NLP, TensorFlow', 'Modélisation prédictive, séries chronologiques, modèles linéaires généralisés, TAL, TensorFlow', '預測建模、時間序列、廣義線性模型、自然語言處理、TensorFlow') },
  { title: text('Spatial analysis', 'Analyse spatiale', '空間分析'), tools: 'GeoPandas, Shapely, QGIS, OpenStreetMap' },
  { title: text('Visualization & analytical apps', 'Visualisation et applications analytiques', '視覺化與分析應用'), tools: 'Power BI, Dash, Matplotlib, Seaborn' },
];

export const labels = {
  skip: text('Skip to content', 'Aller au contenu', '跳至主要內容'),
  navigation: text('Main navigation', 'Navigation principale', '主選單'),
  language: text('Language', 'Langue', '語言'),
  independent: text('Independent projects', 'Projets indépendants', '獨立項目'),
  about: text('About', 'À propos', '關於'),
  experience: text('Experience', 'Expérience', '工作經驗'),
  projects: text('Projects', 'Projets', '項目'),
  research: text('Research', 'Recherche', '研究'),
  contact: text('Contact', 'Contact', '聯絡'),
  portfolio: text('Portfolio', 'Portfolio', '作品集'),
  education: text('Education & qualifications', 'Formation et diplômes', '學歷與資格'),
  expertise: text('Technical expertise', 'Expertise technique', '技術專長'),
  viewProjects: text('Explore the portfolio', 'Explorer le portfolio', '瀏覽作品集'),
  contactNote: text('Get in touch about data, geography or research collaborations.', 'Échangeons sur les données, la géographie ou des collaborations de recherche.', '歡迎聯絡我，交流資料科學、地理或研究合作。'),
  download: text('Download CV (PDF)', 'Télécharger le CV (PDF)', '下載履歷（PDF）'),
  all: text('All', 'Tout', '全部'),
  filter: text('Filter portfolio by category', 'Filtrer le portfolio par catégorie', '按類別篩選作品集'),
  results: text('Results', 'Résultats', '結果'),
  researchHeading: text('Research & publications', 'Recherche et publications', '研究與出版'),
  researchNote: text(
    'My research interests include local weather and climate variability, transportation networks, geographic harmonization and the analysis of urban change.',
    'Je m’intéresse à la météo locale et à la variabilité du climat, aux réseaux de transport, à l’harmonisation géographique et à l’évolution des villes.',
    '我的研究興趣包括本地天氣及氣候變異、交通網絡、地理區劃調和與城市變遷分析。',
  ),
  chartTitle: text('Reading the atmosphere', 'Lire l’atmosphère', '觀察大氣'),
  chartNote: text('Illustrative weather patterns', 'Schémas météorologiques illustratifs', '氣象形態示意'),
  pressure: text('Pressure', 'Pression', '氣壓'),
  wind: text('Wind', 'Vent', '風向'),
};
