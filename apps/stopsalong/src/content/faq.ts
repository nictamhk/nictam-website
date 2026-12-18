import type { Locale } from '../routes';

type Localized = Record<Locale, string>;

function localized(en: string, fr: string, zhHant: string): Localized {
  return { en, fr, 'zh-hant': zhHant };
}

type FaqGroup = {
  heading: Localized;
  questions: {
    question: Localized;
    answer: Localized;
    items?: { label: Localized; description: Localized }[];
  }[];
};

export const faqTitle = localized('Frequently Asked Questions', 'Foire aux questions', '常見問題');

export const faqGroups: FaqGroup[] = [
  {
    heading: localized('Getting to know Stops Along', 'Découvrir Arrêts en chemin', '認識站站行'),
    questions: [
      {
        question: localized('What is Stops Along?', 'Qu’est-ce qu’Arrêts en chemin ?', '甚麼是站站行？'),
        answer: localized(
          'Stops Along is a driving companion that lets you create, customize and drive your own routes, complete with designated stops, automatic stop announcements and real-time journey information. It brings a public transit-inspired experience to your everyday drives and road trips.',
          'Arrêts en chemin vous accompagne au volant. Vous pouvez créer, personnaliser et parcourir vos propres itinéraires, avec des arrêts définis, des annonces automatiques et des informations de trajet en temps réel. L’application transpose l’expérience des transports en commun à vos déplacements quotidiens et à vos voyages sur la route.',
          '站站行是你的駕駛旅伴，讓你建立、自訂並駛行自己的路線，沿途設有指定站點、自動報站及即時行程資訊。無論是日常駕駛，還是長途公路之旅，都能享受靈感源自公共交通的乘車體驗。',
        ),
      },
      {
        question: localized(
          'How is Stops Along different from navigation apps like Google Maps or Apple Maps?',
          'En quoi Arrêts en chemin se distingue-t-elle d’applications de navigation comme Google Maps ou Apple Plans ?',
          '站站行與 Google 地圖或 Apple 地圖等導航應用程式有何分別？',
        ),
        answer: localized(
          'Conventional navigation apps focus on getting you from one place to another. Stops Along focuses on the journey itself, including the places you pass, the stops you make and how your journey progresses. It is designed to complement, rather than to replace your preferred navigation app.',
          'Les applications de navigation classiques vous guident d’un point à un autre. Arrêts en chemin s’intéresse au trajet lui-même, aux lieux que vous traversez, aux arrêts que vous faites et à votre progression. Elle complète votre application de navigation habituelle.',
          '一般導航應用程式着重引導你由起點前往目的地。站站行則着重旅程本身，包括途經的地方、沿途停靠的站點及行程進度。它可配合你常用的導航應用程式使用。',
        ),
      },
      {
        question: localized(
          'Do I need to be a bus driver or a public transit enthusiast to use Stops Along?',
          'Faut-il conduire un autobus ou être passionné de transports en commun pour utiliser Arrêts en chemin ?',
          '一定要是巴士司機或公共交通愛好者，才適合使用站站行嗎？',
        ),
        answer: localized(
          'Not at all. Stops Along is designed for everyday drivers, road trippers, passengers and anyone who enjoys exploring new places or adding a little character to familiar journeys.',
          'Pas du tout. Arrêts en chemin s’adresse aux automobilistes du quotidien, aux adeptes des voyages sur la route, aux passagers et à toute personne qui aime découvrir de nouveaux endroits ou donner un peu de caractère à ses trajets habituels.',
          '完全不用。站站行適合日常駕駛人士、公路旅遊愛好者、乘客，以及喜歡探索新地方或想為熟悉的路程增添趣味的人。',
        ),
      },
      {
        question: localized(
          'Do I have to physically stop at every designated stop?',
          'Dois-je m’arrêter à chaque arrêt défini ?',
          '每個指定站點都必須停車嗎？',
        ),
        answer: localized(
          'No. Stops can represent actual stopping locations, intersections, landmarks or simply points of interest along your journey. You can pass through them without stopping.',
          'Non. Un arrêt peut être un lieu où vous vous arrêtez, un carrefour, un point de repère ou un simple lieu d’intérêt sur votre trajet. Vous pouvez y passer sans vous arrêter.',
          '不用。站點可以是實際停車的地方、路口、地標，或沿途感興趣的地點。你可以直接駛過。',
        ),
      },
    ],
  },
  {
    heading: localized('Creating and managing routes', 'Créer et gérer des itinéraires', '建立及管理路線'),
    questions: [
      {
        question: localized('How do I create a route?', 'Comment créer un itinéraire ?', '如何建立路線？'),
        answer: localized(
          'Stops Along offers three route-building modes:',
          'Arrêts en chemin propose trois modes de création d’itinéraire.',
          '站站行提供三種路線規劃模式。',
        ),
        items: [
          {
            label: localized('Manual', 'Manuel', '手動'),
            description: localized(
              'Choose and customize individual stops along your route.',
              'Choisissez et personnalisez chaque arrêt de votre itinéraire.',
              '自行選擇及自訂路線上的每個站點。',
            ),
          },
          {
            label: localized('Automatic', 'Automatique', '自動'),
            description: localized(
              'Select your origin and destination, and let Stops Along generate intermediate stops based on your preferences.',
              'Choisissez un point de départ et une destination. Arrêts en chemin génère des arrêts intermédiaires selon vos préférences.',
              '選擇起點及目的地，讓站站行按你的偏好加入沿途站點。',
            ),
          },
          {
            label: localized('Road Trip', 'Voyage sur la route', '公路之旅'),
            description: localized(
              'Plan longer journeys with designated stopovers along the way.',
              'Planifiez des trajets plus longs en prévoyant des haltes.',
              '規劃較長的旅程，並指定沿途的停留地點。',
            ),
          },
        ],
      },
      {
        question: localized('Where do the stop names come from?', 'D’où viennent les noms des arrêts ?', '站點名稱從何而來？'),
        answer: localized(
          'Stops Along uses geographical information such as street names, intersections, bus stops and landmarks to generate meaningful stop names. You can also customize them to make your routes more personal.',
          'Arrêts en chemin s’appuie sur des données géographiques comme les noms de rues, les carrefours, les arrêts d’autobus et les points de repère pour attribuer des noms évocateurs aux arrêts. Vous pouvez les modifier pour personnaliser vos itinéraires.',
          '站站行會利用街道名稱、路口、巴士站及地標等地理資料，為站點產生易於辨識的名稱。你亦可以自訂名稱，讓路線更具個人特色。',
        ),
      },
      {
        question: localized(
          'Can I save a route and drive it again later?',
          'Puis-je enregistrer un itinéraire pour le reprendre plus tard ?',
          '可以儲存路線，日後再駛行嗎？',
        ),
        answer: localized(
          'Yes. Your saved routes are available in the Route Library, allowing you to revisit your favourite journeys without having to build them again.',
          'Oui. Vos itinéraires enregistrés se trouvent dans la bibliothèque. Vous pouvez ainsi reprendre vos trajets préférés sans les recréer.',
          '可以。已儲存的路線會保存在路線資料庫，方便你再次走訪喜愛的路線，毋須重新規劃。',
        ),
      },
      {
        question: localized(
          'Can I drive a route in the opposite direction?',
          'Puis-je parcourir un itinéraire en sens inverse ?',
          '可以按相反方向駛行同一條路線嗎？',
        ),
        answer: localized(
          'Yes. Stops Along supports reverse-direction routes, making it convenient to plan both outbound and return journeys. You can review and adjust the reverse route before driving.',
          'Oui. Arrêts en chemin permet d’inverser le sens d’un itinéraire pour faciliter la préparation de l’aller et du retour. Vous pouvez vérifier et ajuster le trajet inverse avant de prendre la route.',
          '可以。站站行支援反向路線，方便規劃去程及回程。你可以在出發前查看及調整反向路線。',
        ),
      },
      {
        question: localized(
          'Can different routes share the same stops?',
          'Plusieurs itinéraires peuvent-ils partager les mêmes arrêts ?',
          '不同路線可以共用站點嗎？',
        ),
        answer: localized(
          'Yes. Stops Along can recognize shared stops across your local routes, allowing you to build your own interconnected route network over time.',
          'Oui. Arrêts en chemin peut repérer les arrêts communs à vos itinéraires locaux. Vous pouvez ainsi constituer progressivement votre propre réseau interconnecté.',
          '可以。站站行能辨識你在同一地區的路線所共用的站點，讓你逐步建立互相連接的個人路線網絡。',
        ),
      },
    ],
  },
  {
    heading: localized('On the road', 'Sur la route', '旅途中'),
    questions: [
      {
        question: localized(
          'How does Stops Along know when I have reached a stop?',
          'Comment Arrêts en chemin sait-elle que je suis arrivé à un arrêt ?',
          '站站行如何知道我已到達某個站點？',
        ),
        answer: localized(
          'Stops Along uses your device’s location to track your progress along the route. As you approach or pass designated stops, the app updates your journey information and plays the corresponding announcements.',
          'Arrêts en chemin utilise la position de votre appareil pour suivre votre progression. Lorsque vous approchez d’un arrêt défini ou le dépassez, l’application met à jour les informations du trajet et diffuse l’annonce correspondante.',
          '站站行利用裝置的定位資訊追蹤你的路線進度。當你接近或途經指定站點，應用程式會更新行程資訊並播放相應的報站廣播。',
        ),
      },
      {
        question: localized(
          'What is the difference between Driver’s View and Passenger View?',
          'Quelle est la différence entre la vue conducteur et la vue passager ?',
          '駕駛者畫面與乘客畫面有何分別？',
        ),
        answer: localized(
          'Driver’s View prioritizes essential driving information, including your next stop and journey progress. Passenger View offers a public transit-inspired display, allowing passengers to follow the route and see upcoming stops.',
          'La vue conducteur met en avant les informations essentielles à la conduite, dont le prochain arrêt et la progression du trajet. La vue passager s’inspire des écrans à bord des transports en commun et permet de suivre l’itinéraire et de voir les prochains arrêts.',
          '駕駛者畫面優先顯示下一站及行程進度等駕駛所需的資訊。乘客畫面以公共交通的車廂資訊屏幕為靈感，方便乘客掌握路線及查看即將到達的站點。',
        ),
      },
      {
        question: localized(
          'Can I hear stop announcements while listening to music?',
          'Puis-je entendre les annonces d’arrêt en écoutant de la musique ?',
          '聽音樂時仍可收聽報站廣播嗎？',
        ),
        answer: localized(
          'Yes. Stops Along is designed to temporarily lower the volume of other audio when playing announcements, allowing you to continue enjoying your music or podcasts between stops.',
          'Oui. Pendant une annonce, Arrêts en chemin baisse temporairement le volume des autres contenus audio. Vous pouvez continuer à écouter votre musique ou vos balados entre les arrêts.',
          '可以。播放報站廣播時，站站行會暫時調低其他音訊的音量，讓你在各站之間繼續收聽音樂或 Podcast。',
        ),
      },
      {
        question: localized(
          'Can I use Stops Along with Apple CarPlay?',
          'Puis-je utiliser Arrêts en chemin avec Apple CarPlay ?',
          '站站行可以配合 Apple CarPlay 使用嗎？',
        ),
        answer: localized(
          'Stops Along supports journey information through Live Activities on compatible CarPlay systems, allowing you to see your upcoming stop and journey progress without having to look at your iPhone.',
          'Sur les systèmes CarPlay compatibles, Arrêts en chemin affiche les informations du trajet via les Activités en direct. Vous pouvez consulter le prochain arrêt et votre progression sans regarder votre iPhone.',
          '在兼容的 CarPlay 系統上，站站行可透過「即時動態」顯示行程資訊。你毋須查看 iPhone，便可得知下一站及行程進度。',
        ),
      },
      {
        question: localized(
          'Can I follow my journey without keeping the app open on screen?',
          'Puis-je suivre mon trajet sans garder l’application affichée à l’écran ?',
          '毋須一直開啟應用程式畫面，也能查看行程嗎？',
        ),
        answer: localized(
          'Live Activities allow you to follow essential journey information directly from your iPhone’s Lock Screen and, on compatible devices, the Dynamic Island.',
          'Les Activités en direct permettent de consulter les informations essentielles du trajet sur l’écran verrouillé de l’iPhone et, sur les appareils compatibles, dans la Dynamic Island.',
          '透過「即時動態」，你可直接在 iPhone 的鎖定畫面查看主要行程資訊。兼容的型號亦可在 Dynamic Island 顯示這些資訊。',
        ),
      },
    ],
  },
  {
    heading: localized('Language and availability', 'Langues et disponibilité', '語言及適用地區'),
    questions: [
      {
        question: localized(
          'What languages does Stops Along support?',
          'Quelles langues Arrêts en chemin prend-elle en charge ?',
          '站站行支援哪些語言？',
        ),
        answer: localized(
          'Stops Along is designed for English, French and Traditional Chinese users, with multilingual journey announcements that help reflect the linguistic character of the places you travel through.',
          'Arrêts en chemin est conçue pour les utilisateurs de l’anglais, du français et du chinois traditionnel. Les annonces multilingues reflètent le caractère linguistique des lieux que vous traversez.',
          '站站行支援英文、法文及繁體中文，並提供多語行程廣播，讓廣播更貼近途經地區的語言特色。',
        ),
      },
      {
        question: localized(
          'Which regions does Stops Along support?',
          'Dans quelles régions peut-on utiliser Arrêts en chemin ?',
          '站站行適用於哪些地區？',
        ),
        answer: localized(
          'Theoretically, Stops Along uses geographical data from Apple Maps and OpenStreetMap, allowing you to create routes in most countries and regions around the world. The availability and accuracy of stop information may vary by region. The application has been thoroughly tested in various Canadian cities, including: Regina, SK; Winnipeg, MB; Toronto, ON; Ottawa, ON; Montréal, QC',
          'En principe, les données géographiques d’Apple Plans et d’OpenStreetMap permettent de créer des itinéraires dans la plupart des pays et régions du monde. La disponibilité et la précision des informations sur les arrêts peuvent varier selon la région. L’application a fait l’objet de tests approfondis dans plusieurs villes canadiennes, notamment Regina (Saskatchewan), Winnipeg (Manitoba), Toronto et Ottawa (Ontario), ainsi que Montréal (Québec).',
          '站站行使用 Apple 地圖及 OpenStreetMap 的地理資料，理論上可在全球大部分國家及地區建立路線。站點資料的供應情況及準確度會因地區而異。應用程式已在多個加拿大城市進行詳細測試，包括薩斯喀徹溫省的里賈納、曼尼托巴省的溫尼伯、安大略省的多倫多及渥太華，以及魁北克省的蒙特利爾。',
        ),
      },
      {
        question: localized('Do I need an internet connection?', 'Ai-je besoin d’une connexion Internet ?', '需要連接互聯網嗎？'),
        answer: localized(
          'An internet connection is recommended when creating new routes and retrieving geographical information. Some previously retrieved information may be cached on your device, but full offline functionality is not guaranteed.',
          'Une connexion Internet est recommandée lors de la création d’itinéraires et du chargement de données géographiques. Certaines données déjà récupérées peuvent être conservées sur votre appareil, mais toutes les fonctions ne sont pas garanties hors ligne.',
          '建立新路線及擷取地理資料時，建議連接互聯網。部分先前取得的資料可能會暫存在裝置上，但未必能在離線情況下使用所有功能。',
        ),
      },
      {
        question: localized(
          'Is Stops Along a replacement for safe driving practices?',
          'Arrêts en chemin remplace-t-elle les bonnes pratiques de conduite ?',
          '使用站站行可以代替安全駕駛守則嗎？',
        ),
        answer: localized(
          'No. Always follow road signs, traffic regulations and actual road conditions. Configure your routes before driving and avoid interacting with your device while operating a vehicle.',
          'Non. Respectez toujours la signalisation, le code de la route et les conditions réelles de circulation. Configurez vos itinéraires avant de partir et évitez de manipuler votre appareil au volant.',
          '不可以。請時刻遵守道路標誌及交通規例，並留意實際路況。出發前應先設定路線，駕駛期間避免操作裝置。',
        ),
      },
    ],
  },
];
