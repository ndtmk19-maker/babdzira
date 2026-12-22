import { Locale } from './menuData';

export interface GalleryItem {
  id: string;
  src: string;
  aspect: 'wide' | 'portrait' | 'square';
  kind: 'conceptual' | 'authentic';
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: './images/hero-algiers-bay.jpg',
    aspect: 'wide',
    kind: 'conceptual',
    title: {
      fr: 'Terrasse face à la Baie d’Alger',
      ar: 'شرفة تطل على خليج الجزائر',
      en: 'Terrace Overlooking Algiers Bay',
    },
    caption: {
      fr: 'Visuel de direction artistique conceptuel — à remplacer par la photographie officielle.',
      ar: 'تصور فني مقترح — يُستبدل بالتصوير الرسمي للمقهى.',
      en: 'Conceptual art-direction visual — pending official photography.',
    },
  },
  {
    id: 'gal-2',
    src: './images/signature-dzira-moment.jpg',
    aspect: 'portrait',
    kind: 'conceptual',
    title: {
      fr: 'L’Instant Dzira',
      ar: 'لحظة دزيرة المميزة',
      en: 'The Dzira Ritual',
    },
    caption: {
      fr: 'Direction artistique conceptuelle inspirée du Cocktail Dzira (dattes Degla Nour, miel, pistache) et des crêpes maison.',
      ar: 'تصور فني مستوحى من كوكتيل دزيرة (تمر دقلة نور، عسل، فستق) والكريب المنزلي.',
      en: 'Conceptual editorial scene inspired by Cocktail Dzira (Degla Nour dates, honey, pistachio) and house crêpes.',
    },
  },
  {
    id: 'gal-3',
    src: './images/interior-casbah-lounge.jpg',
    aspect: 'wide',
    kind: 'conceptual',
    title: {
      fr: 'Architecture & Zellige Bleu Marine',
      ar: 'العمارة والزليج الأزرق البحري',
      en: 'Architecture & Navy Zellij',
    },
    caption: {
      fr: 'Étude d’ambiance conceptuelle mêlant arcade casbah, laiton brossé et céramique méditerranéenne.',
      ar: 'دراسة أجواء تصويرية تجمع بين أقواس القصبة والنحاس المصقول والزليج المتوسطي.',
      en: 'Conceptual mood study blending Casbah arches, brushed brass, and Mediterranean ceramics.',
    },
  },
  {
    id: 'gal-4',
    src: 'https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Affogato.jpg',
    aspect: 'square',
    kind: 'authentic',
    title: {
      fr: 'Affogato — 500 DA',
      ar: 'أفوغاتو — 500 دج',
      en: 'Affogato — 500 DA',
    },
    caption: {
      fr: 'Photographie originale issue du menu officiel Bab Dzira.',
      ar: 'صورة أصلية من القائمة الرسمية لباب دزيرة.',
      en: 'Authentic product photo from Bab Dzira’s existing menu.',
    },
  },
  {
    id: 'gal-5',
    src: './images/algiers-blue-hour.jpg',
    aspect: 'wide',
    kind: 'conceptual',
    title: {
      fr: 'L’Heure Bleue — Bd Zighoud Youcef',
      ar: 'الساعة الزرقاء — شارع زيغود يوسف',
      en: 'Blue Hour — Bd Zighoud Youcef',
    },
    caption: {
      fr: 'Atmosphère nocturne conceptuelle sur le front de mer d’Alger.',
      ar: 'أجواء مسائية تصويرية على الواجهة البحرية للجزائر العاصمة.',
      en: 'Conceptual twilight atmosphere along the Algiers waterfront.',
    },
  },
  {
    id: 'gal-6',
    src: 'https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Cappuccino%20Aromatise%CC%81.jpg',
    aspect: 'square',
    kind: 'authentic',
    title: {
      fr: 'Cappuccino Aromatisé',
      ar: 'كابتشينو منكّه',
      en: 'Flavored Cappuccino',
    },
    caption: {
      fr: 'Photographie originale issue du menu officiel Bab Dzira.',
      ar: 'صورة أصلية من القائمة الرسمية لباب دزيرة.',
      en: 'Authentic product photo from Bab Dzira’s existing menu.',
    },
  },
  {
    id: 'gal-7',
    src: './images/algiers-door-texture.jpg',
    aspect: 'wide',
    kind: 'conceptual',
    title: {
      fr: 'La Porte — Symbole de Bab Dzira',
      ar: 'الباب — رمز باب دزيرة',
      en: 'The Door — Symbol of Bab Dzira',
    },
    caption: {
      fr: 'Étude architecturale conceptuelle inspirée des portes historiques de la Casbah d’Alger.',
      ar: 'دراسة معمارية تصويرية مستوحاة من أبواب القصبة التاريخية في الجزائر.',
      en: 'Conceptual architectural study inspired by historic doors of the Casbah of Algiers.',
    },
  },
  {
    id: 'gal-8',
    src: 'https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/fraisier.jpg',
    aspect: 'square',
    kind: 'authentic',
    title: {
      fr: 'Fraisier — 700 DA',
      ar: 'فريزيي — 700 دج',
      en: 'Fraisier — 700 DA',
    },
    caption: {
      fr: 'Photographie originale issue du menu officiel Bab Dzira.',
      ar: 'صورة أصلية من القائمة الرسمية لباب دزيرة.',
      en: 'Authentic product photo from Bab Dzira’s existing menu.',
    },
  },
];
