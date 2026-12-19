import type { Locale } from '../routes';

export const supportEmail = 'stopsalong-support@nictam.com';
export const appStoreUrl = verifiedAppStoreUrl('');

function verifiedAppStoreUrl(value: string) {
  const url = URL.canParse(value) ? new URL(value) : undefined;
  return url?.origin === 'https://apps.apple.com' && /\/app\/(?:[^/]+\/)?id\d+\/?$/.test(url.pathname)
    ? url.href
    : undefined;
}

export const planners = ['automatic', 'manual', 'road-trip'] as const;
export const views = ['driver', 'passenger'] as const;
export const tools = ['library', 'journal'] as const;
type Feature = (typeof planners)[number] | (typeof views)[number] | (typeof tools)[number];

type FeatureCopy = {
  title: string;
  body: string;
};

type LocaleCopy = {
  appName: string;
  tagline: string;
  description: string;
  skip: string;
  navigation: string;
  language: string;
  features: string;
  support: FeatureCopy;
  privacy: FeatureCopy;
  planner: string;
  views: string;
  beyond: string;
  announcements: FeatureCopy;
  mockup: string;
  onboardingPreview: string;
  journalPreview: string;
  homePreview: string;
  exampleRoute: string;
  nextStop: string;
  appStore: FeatureCopy & { action: string };
  items: Record<Feature, FeatureCopy>;
};

export const content: Record<Locale, LocaleCopy> = {
  en: {
    appName: 'Stops Along',
    tagline: 'Every journey has its stops.',
    description: 'Build routes with your own stops and hear announcements along the way. Plan anything from a drive across town to a road trip.',
    skip: 'Skip to content',
    navigation: 'Main navigation',
    language: 'Language',
    features: 'Explore features',
    support: {
      title: 'FAQs & Support',
      body: 'Have a question or need help with Stops Along? Send us an email.',
    },
    privacy: {
      title: 'Privacy policy',
      body: 'Privacy information for Stops Along.',
    },
    planner: 'Build routes your way',
    views: 'Two ways to follow the trip',
    beyond: 'Before and after the drive',
    announcements: {
      title: 'Personalized stop announcements',
      body: 'Give each stop a name that makes sense for your trip. Hear automatic announcements as you approach stops, from familiar intersections to landmarks along the way.',
    },
    mockup: 'CarPlay and iPhone interface mockup',
    onboardingPreview: 'French welcome screen with the Stops Along icon against blue skies and green hills',
    journalPreview: 'Trip Journal showing on-time performance, accumulated delay and recent trips',
    homePreview: 'App home screen showing a map of nearby routes and shortcuts to plan a trip',
    exampleRoute: 'Example route',
    nextStop: 'Next stop',
    appStore: {
      title: 'Stops Along on the App Store',
      body: 'The download link will appear here when it’s available.',
      action: 'Download on the App Store',
    },
    items: {
      automatic: { title: 'Automatic route building', body: 'Choose a start and destination and have the app place stops along the route. Review the result in the Route Editor.' },
      manual: { title: 'Manual route building', body: 'Search for places or tap the map to choose your own stops. Move and reorder stops to shape your route.' },
      driver: { title: 'Driver’s View', body: 'See the next stop, your route on the map, and an estimated arrival time.' },
      passenger: { title: 'Passenger’s View', body: 'Follow an itinerary of upcoming stops and scheduled times, laid out like an onboard transit display.' },
      library: { title: 'Route Library and shared stops', body: 'Find saved routes and reuse the same stop across different routes. Browse stops on the map or search by name.' },
      'road-trip': { title: 'Road Trip', body: 'Mark stops and points of interest on a long-distance excursion. Set aside time for a meal, a lookout or another stopover.' },
      journal: { title: 'Trip Journal', body: 'Look back at individual trips and their stats, including distance driven, time on the road and how closely you kept to the schedule.' },
    },
  },
  fr: {
    appName: 'Arrêts en chemin',
    tagline: 'Chaque trajet a ses propres arrêts',
    description: 'Créez vos itinéraires avec vos propres arrêts et écoutez les annonces en chemin, pour une traversée de la ville ou un long voyage sur la route.',
    skip: 'Aller au contenu',
    navigation: 'Navigation principale',
    language: 'Langue',
    features: 'Découvrir les fonctionnalités',
    support: {
      title: 'FAQ et assistance',
      body: 'Une question sur Arrêts en chemin ou besoin d’aide ? Écrivez-nous par courriel.',
    },
    privacy: {
      title: 'Politique de confidentialité',
      body: 'Informations sur la confidentialité de l’application Arrêts en chemin.',
    },
    planner: 'Composez vos itinéraires',
    views: 'Deux façons de suivre le trajet',
    beyond: 'Avant et après le trajet',
    announcements: {
      title: 'Annonces d’arrêt personnalisées',
      body: 'Nommez vos arrêts selon votre trajet. À l’approche d’une intersection familière ou d’un lieu d’intérêt, une annonce se déclenche automatiquement.',
    },
    mockup: 'Maquette des interfaces CarPlay et iPhone',
    onboardingPreview: 'Écran d’accueil en français avec l’icône d’Arrêts en chemin sur fond de ciel bleu et de collines vertes',
    journalPreview: 'Journal de bord indiquant la ponctualité, le retard cumulé et les trajets récents',
    homePreview: 'Écran principal avec une carte des itinéraires à proximité et des raccourcis pour planifier un trajet',
    exampleRoute: 'Exemple d’itinéraire',
    nextStop: 'Prochain arrêt',
    appStore: {
      title: 'Arrêts en chemin sur l’App Store',
      body: 'Le lien de téléchargement sera affiché ici dès qu’il sera disponible.',
      action: 'Télécharger dans l’App Store',
    },
    items: {
      automatic: { title: 'Création automatique', body: 'Choisissez un point de départ et une destination pour que l’application place des arrêts sur le trajet. Vérifiez le résultat dans l’éditeur d’itinéraire.' },
      manual: { title: 'Création manuelle', body: 'Recherchez des lieux ou touchez la carte pour choisir vos arrêts. Déplacez-les et réorganisez-les pour adapter l’itinéraire.' },
      driver: { title: 'Vue conducteur', body: 'Consultez le prochain arrêt, l’itinéraire sur la carte et l’heure d’arrivée estimée.' },
      passenger: { title: 'Vue passager', body: 'Suivez les prochains arrêts et les horaires prévus dans une présentation inspirée des écrans à bord des transports en commun.' },
      library: { title: 'Bibliothèque d’itinéraires et arrêts partagés', body: 'Retrouvez les itinéraires enregistrés et réutilisez un même arrêt sur plusieurs trajets. Explorez les arrêts sur la carte ou recherchez-les par nom.' },
      'road-trip': { title: 'Voyage sur la route', body: 'Placez des arrêts et des points d’intérêt sur un itinéraire de longue distance. Prévoyez du temps pour un repas, un belvédère ou une autre halte.' },
      journal: { title: 'Journal de bord', body: 'Revenez sur chaque trajet et ses statistiques, comme la distance parcourue, le temps de conduite et le respect de l’horaire.' },
    },
  },
  'zh-hant': {
    appName: '站站行',
    tagline: '每段旅程，都有屬於每一站的風景',
    description: '規劃路線，加入自己選擇的停靠站，沿途收聽到站廣播。無論在市區穿梭，還是踏上長途公路之旅，都可以按自己的節奏出發。',
    skip: '跳至主要內容',
    navigation: '主選單',
    language: '語言',
    features: '探索功能',
    support: {
      title: '常見問題與支援',
      body: '對站站行有疑問，或需要協助？歡迎透過電郵聯絡我們。',
    },
    privacy: {
      title: '私隱政策',
      body: '站站行應用程式的私隱資料。',
    },
    planner: '按自己的方式規劃路線',
    views: '兩種方式掌握行程',
    beyond: '出發之前，抵達之後',
    announcements: {
      title: '自訂到站廣播',
      body: '為沿途每個停靠站命名。接近熟悉的路口或沿途景點時，應用程式會自動播放到站廣播。',
    },
    mockup: 'CarPlay 與 iPhone 介面示意圖',
    onboardingPreview: '法文歡迎畫面，藍天與綠丘襯托站站行圖示',
    journalPreview: '旅程日誌顯示準點表現、累積延誤及最近的旅程',
    homePreview: '應用程式首頁顯示附近路線地圖及規劃行程的捷徑',
    exampleRoute: '示例路線',
    nextStop: '下一站',
    appStore: {
      title: '在 App Store 取得站站行',
      body: '下載連結將於開放下載後在此顯示。',
      action: '從 App Store 下載',
    },
    items: {
      automatic: { title: '自動規劃路線', body: '選擇起點與目的地，讓應用程式在沿途加入停靠站，再在路線編輯器中查看結果。' },
      manual: { title: '手動規劃路線', body: '搜尋地點或點按地圖，選擇自己的停靠站。移動站點或調整順序，規劃適合自己的路線。' },
      driver: { title: '駕駛者畫面', body: '查看下一站、地圖上的路線與預計抵達時間。' },
      passenger: { title: '乘客畫面', body: '以車廂資訊屏幕為靈感，清楚呈現即將到達的站點及預定時間。' },
      library: { title: '路線資料庫與共用站點', body: '查閱已儲存的路線，並在不同路線重用同一站點。可在地圖瀏覽站點或按名稱搜尋。' },
      'road-trip': { title: '公路之旅', body: '在長途路線上標記停靠站與景點，為用餐、觀景或其他途中停留預留時間。' },
      journal: { title: '旅程日誌', body: '回顧個別旅程的詳細統計，包括行駛距離、駕駛時間及準點表現。' },
    },
  },
};
