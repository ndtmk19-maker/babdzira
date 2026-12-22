import { Locale } from './menuData';

export const BUSINESS_INFO = {
  name: 'Bab Dzira & Coffee',
  nameAr: 'باب دزيرة كوفي',
  tagline: {
    fr: 'Café · Pâtisserie · Cocktails · Vue sur la Baie d’Alger',
    ar: 'قهوة · حلويات · كوكتيلات · إطلالة على خليج الجزائر',
    en: 'Coffee · Pastry · Mocktails · Overlooking the Bay of Algiers',
  } as Record<Locale, string>,
  address: {
    street: 'Boulevard Zighoud Youcef',
    city: 'Alger Centre 16000',
    country: 'Algérie',
    plusCode: 'Q3G6+3MH Alger',
    landmark: {
      fr: 'Face au port d’Alger, promenade du front de mer Bab Dzira',
      ar: 'مقابل ميناء الجزائر، واجهة باب دزيرة البحرية',
      en: 'Facing the Port of Algiers, Bab Dzira waterfront promenade',
    } as Record<Locale, string>,
  },
  coords: {
    lat: 36.7751995,
    lng: 3.0617412,
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/Bab+Dzira+%26+Coffee/@36.7751995,3.0617412,17z/',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=36.7751995,3.0617412',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=36.7751995,3.0617412&hl=fr&z=17&output=embed',
  delivery: ['Yassir', 'Temtem'],
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@babdzira_coffee',
      url: 'https://www.instagram.com/babdzira_coffee',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Bab Dzira Coffee',
      url: 'https://web.facebook.com/babdziracoffee/',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@babdzira_coffee_icecream',
      url: 'https://www.tiktok.com/@babdzira_coffee_icecream',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: '@BabDziracoffeerestaurants',
      url: 'https://www.youtube.com/@babdziracoffeerestaurants',
    },
  ],
  // Transparent verification list: conflicting or placeholder items found online
  hoursSources: [
    {
      source: 'babdzira.net (Accueil)',
      value: '10:00 – 23:00',
    },
    {
      source: 'babdzira.net (Contact)',
      value: '09:00 – 01:00',
    },
    {
      source: 'babdzira.com (extrait public)',
      value: 'Sam–Jeu 06:00 – 01:00 · Ven 15:30 – 01:00',
    },
  ],
  contactToConfirm: {
    phone: '+213 XXX XX XX XX (à confirmer)',
    emailFound: 'babdziracoffealger@gmail.com',
  },
  ownerChecklist: {
    fr: [
      'Confirmer le numéro de téléphone officiel (masqué sur babdzira.net).',
      'Valider l’email officiel (babdziracoffealger@gmail.com vs contact@babdzira.dz).',
      'Harmoniser les horaires exacts (ramadan, week-end et vendredi).',
      'Remplacer les 5 visuels conceptuels par un shooting officiel haute résolution.',
      'Confirmer les prix en DA et la carte salée complète (si active sur babdzira.com).',
      'Confirmer les soirées musicales, événements ou réservations privées.',
    ],
    ar: [
      'تأكيد رقم الهاتف الرسمي (غير مكتمل على babdzira.net).',
      'اعتماد البريد الإلكتروني الرسمي (babdziracoffealger@gmail.com أو contact@babdzira.dz).',
      'توحيد أوقات العمل الرسمية (أيام الأسبوع والجمعة).',
      'استبدال الصور التصويرية الخمس بصور احترافية أصلية للمقهى.',
      'مراجعة الأسعار بالدينار الجزائري والقائمة المالحة إن وجدت.',
      'تأكيد إقامة أي فعاليات أو أمسيات أو خدمة الحجز المسبق.',
    ],
    en: [
      'Confirm the official phone number (placeholder on babdzira.net).',
      'Confirm the official email address (babdziracoffealger@gmail.com vs contact@babdzira.dz).',
      'Reconcile opening hours across web listings (weekdays & Friday).',
      'Replace the 5 conceptual art-direction visuals with an official photo shoot.',
      'Verify live DZD prices and whether savory dishes from babdzira.com are included.',
      'Confirm any recurring live music, events, or private booking services.',
    ],
  } as Record<Locale, string[]>,
};
