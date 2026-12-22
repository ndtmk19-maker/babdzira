// Authentic Bab Dzira & Coffee menu extracted from https://www.babdzira.net/menu
// All product names, prices (DZD/DA), real R2 photography URLs, and real R2 3D .glb scans
// are preserved verbatim. Prices & availability should be confirmed by the owners before launch.

export type Locale = 'fr' | 'ar' | 'en';
export type MenuGroup = 'all' | 'coffee' | 'cold' | 'sweet' | 'extras';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  priceLabel: string;
  desc: string;
  image: string | null;
  model3d: string | null;
  categoryId: string;
  signature: boolean;
}

export interface MenuCategory {
  id: string;
  group: Exclude<MenuGroup, 'all'>;
  label: Record<Locale, string>;
  has3d: boolean;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    "id": "crepes",
    "group": "sweet",
    "label": {
      "fr": "Crêpes",
      "ar": "كريب",
      "en": "Crêpes"
    },
    "has3d": true,
    "items": [
      {
        "id": "crepes-1",
        "name": "Crêpe Chocolat",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Crêpe au chocolat fondu.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%20chocolat%20dz.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-2",
        "name": "Crêpe Bueno",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Crêpe fourrée au chocolat Bueno.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%20bueno%20dz.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-3",
        "name": "Crêpe Pistache",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Crêpe à la crème de pistache.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%20pistache%20dz.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-4",
        "name": "Crêpe Caramel",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Crêpe au caramel onctueux.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%20caramel.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-5",
        "name": "Crêpe Nature",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Crêpe nature classique.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%20nature%20dz.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-6",
        "name": "Crêpe Chocolat Banane",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Crêpe nature classique.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%20chocolat%20dz.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-7",
        "name": "Crêpe Chocolat 2 Fruits",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "Crêpe chocolat et deux fruits au choix.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%202%20fruits%20dz.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-8",
        "name": "Crêpe Chocolat 3 Fruits",
        "price": 900,
        "priceLabel": "900 DA",
        "desc": "Crêpe chocolat et trois fruits au choix.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%203%20fruits%20dz.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-9",
        "name": "Crêpe Nutella Croustillante",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Crêpe au Nutella et éclats croustillants.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%20nutella%20croustillante.glb",
        "categoryId": "crepes",
        "signature": false
      },
      {
        "id": "crepes-10",
        "name": "Crêpe Dzira ✦",
        "price": 1200,
        "priceLabel": "1 200 DA",
        "desc": "Nutella et fruits et glace et fruits secs.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/crepe%20dzira.glb",
        "categoryId": "crepes",
        "signature": true
      }
    ]
  },
  {
    "id": "gaufres",
    "group": "sweet",
    "label": {
      "fr": "Gaufres",
      "ar": "وافل",
      "en": "Waffles"
    },
    "has3d": true,
    "items": [
      {
        "id": "gaufres-1",
        "name": "Gaufre Chocolat",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Gaufre croustillante au chocolat.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/gaufre%20chocolat%20dz.glb",
        "categoryId": "gaufres",
        "signature": false
      },
      {
        "id": "gaufres-2",
        "name": "Gaufre Bueno",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Gaufre croustillante au Bueno.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/gaufre%20bueno.glb",
        "categoryId": "gaufres",
        "signature": false
      },
      {
        "id": "gaufres-3",
        "name": "Gaufre Pistache",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Gaufre croustillante à la pistache.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/gaufre%20pistache.glb",
        "categoryId": "gaufres",
        "signature": false
      },
      {
        "id": "gaufres-4",
        "name": "Gaufre Caramel",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Gaufre croustillante au caramel.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/gaufre%20caramel.glb",
        "categoryId": "gaufres",
        "signature": false
      },
      {
        "id": "gaufres-5",
        "name": "Gaufre Nature",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Gaufre croustillante nature.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/gaufre%20nature%20dz.glb",
        "categoryId": "gaufres",
        "signature": false
      },
      {
        "id": "gaufres-6",
        "name": "Gaufre Nutella",
        "price": 900,
        "priceLabel": "900 DA",
        "desc": "Gaufre généreuse au Nutella.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/gaufre%20chocolat%20dz.glb",
        "categoryId": "gaufres",
        "signature": false
      },
      {
        "id": "gaufres-7",
        "name": "Gaufre Dzira ✦",
        "price": 1200,
        "priceLabel": "1 200 DA",
        "desc": "Nutella et fruits et glace et fruits secs.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/gaufre%20dzira.glb",
        "categoryId": "gaufres",
        "signature": true
      }
    ]
  },
  {
    "id": "pancakes",
    "group": "sweet",
    "label": {
      "fr": "Pancakes",
      "ar": "بانكيك",
      "en": "Pancakes"
    },
    "has3d": true,
    "items": [
      {
        "id": "pancakes-1",
        "name": "Pancake Chocolat",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Pancakes moelleux au chocolat.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20chocolat%20dz.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-2",
        "name": "Pancake Bueno",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Pancakes moelleux au Bueno.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20bueno.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-3",
        "name": "Pancake Pistache",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Pancakes moelleux à la pistache.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20pistache%20dz.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-4",
        "name": "Pancake Caramel",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Pancakes moelleux au caramel.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20caramel.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-5",
        "name": "Pancake Chocolat Banane",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Pancakes chocolat et banane.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20banane%20dz.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-6",
        "name": "Pancake nature",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Pancakes nature classiques.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20nature.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-7",
        "name": "Pancake Chocolat 2 Fruits",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "Pancakes chocolat et deux fruits.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%202%20fruits%20dz.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-8",
        "name": "Pancake Chocolat 3 Fruits",
        "price": 900,
        "priceLabel": "900 DA",
        "desc": "Pancakes chocolat et trois fruits.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%203%20fruits.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-9",
        "name": "Pancake Nutella",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Pancakes généreux au Nutella.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20chocolat%20dz.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-10",
        "name": "Pancake Sirop d'érable",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Pancakes au sirop d'érable.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20sirou.glb",
        "categoryId": "pancakes",
        "signature": false
      },
      {
        "id": "pancakes-11",
        "name": "Pancake Dzira ✦",
        "price": 1200,
        "priceLabel": "1 200 DA",
        "desc": "Nutella et fruits et glace et fruits secs.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/pancake%20dzira.glb",
        "categoryId": "pancakes",
        "signature": true
      }
    ]
  },
  {
    "id": "autres-desserts",
    "group": "sweet",
    "label": {
      "fr": "Autres Desserts",
      "ar": "حلويات أخرى",
      "en": "More Desserts"
    },
    "has3d": true,
    "items": [
      {
        "id": "autres-desserts-1",
        "name": "Assiette de fruits",
        "price": 1400,
        "priceLabel": "1 400 DA",
        "desc": "Fruits de saison.",
        "image": null,
        "model3d": "https://pub-235bb593f2704dea88a5c6c4fda2c910.r2.dev/assiete%20de%20fruits%20dz.glb",
        "categoryId": "autres-desserts",
        "signature": false
      },
      {
        "id": "autres-desserts-2",
        "name": "Fraisier",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Cœur au fraise.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/fraisier.jpg",
        "model3d": null,
        "categoryId": "autres-desserts",
        "signature": true
      },
      {
        "id": "autres-desserts-3",
        "name": "Tarte au fraise",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/tarte%20au%20fraise.jpg",
        "model3d": null,
        "categoryId": "autres-desserts",
        "signature": false
      }
    ]
  },
  {
    "id": "boissons-chaudes",
    "group": "coffee",
    "label": {
      "fr": "Boissons Chaudes",
      "ar": "مشروبات ساخنة",
      "en": "Hot Drinks"
    },
    "has3d": false,
    "items": [
      {
        "id": "boissons-chaudes-1",
        "name": "Espresso",
        "price": 300,
        "priceLabel": "300 DA",
        "desc": "Café noir classique.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/espresso.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-2",
        "name": "Doppio",
        "price": 450,
        "priceLabel": "450 DA",
        "desc": "Double espresso.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/doppio.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-3",
        "name": "Capsule Nespresso",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Capsule de café premium.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/capsule%20lavazza.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-4",
        "name": "Capsule Lavazza",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Capsule de café premium.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/capsule%20lavazza.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-5",
        "name": "Capsule Illy",
        "price": 350,
        "priceLabel": "350 DA",
        "desc": "Sélection de café Illy.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/capsule%20lavazza.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-6",
        "name": "Capsule L'Or",
        "price": 350,
        "priceLabel": "350 DA",
        "desc": "Sélection de café L'Or.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/capsule%20lavazza.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-7",
        "name": "Affogato",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Espresso sur une boule de glace vanille.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Affogato.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": true
      },
      {
        "id": "boissons-chaudes-8",
        "name": "Americano",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Espresso allongé à l'eau chaude.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Affogato.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-9",
        "name": "Cappuccino Classique",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Mélange espresso et mousse de lait.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/cappucino.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-10",
        "name": "Cappuccino Aromatisé",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Cappuccino avec arôme au choix.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Cappuccino%20Aromatise%CC%81.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-11",
        "name": "Matcha Latte",
        "price": 550,
        "priceLabel": "550 DA",
        "desc": "Thé matcha avec lait chaud.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/matcha%20latte.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-12",
        "name": "Latte Classique",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Espresso avec beaucoup de lait chaud.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/latte%20classique.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-13",
        "name": "Latte Aromatisé",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Latte avec arôme au choix.",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-14",
        "name": "Café Gourmand",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-15",
        "name": "Latte Gourmand",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-16",
        "name": "Latte Mocha",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Espresso chocolat et lait chaud.",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-17",
        "name": "Café moka à la Parisienne",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Café moka façon parisienne.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Cafe%CC%81%20moka%20a%CC%80%20la%20Parisienne.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-18",
        "name": "Dalgona",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Café fouetté miel et une touche de lait.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Dalgona.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-19",
        "name": "Spanish Coffee",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Espresso et lait concentré sucré.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/spanish%20coffee.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-20",
        "name": "Dark Storm",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Espresso et jus d'orange et caramel.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/dark%20storm.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-21",
        "name": "Latté Tiramisu",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Mascarpone et boudoir et cacao et vanille.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/latte%CC%81%20tiramisu.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-22",
        "name": "Chocolat Chaud 70% Cacao",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Chocolat chaud onctueux 70% cacao.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/chocolat%20chaud%2070%25.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-23",
        "name": "Chocolat Chaud 50% Cacao",
        "price": 650,
        "priceLabel": "650 DA",
        "desc": "Chocolat chaud onctueux 50% cacao.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/chocolat%20chaud%2050%25.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-24",
        "name": "Chocolat Chaud Bounty",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Chocolat chaud à la noix de coco.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/chocolat%20chaud%20bounty.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-25",
        "name": "Chocolat Caramel Fleur de Sel",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Chocolat chaud caramel et pointe de sel.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/chocolat%20caramel%20fleur%20de%20sel.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-26",
        "name": "Café Liégeois",
        "price": 650,
        "priceLabel": "650 DA",
        "desc": "Glace et chantilly et cacao.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/cafe%CC%81%20lie%CC%81geois.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-27",
        "name": "Spéculoos Latté",
        "price": 550,
        "priceLabel": "550 DA",
        "desc": "Latté au goût de biscuit Spéculoos.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/spe%CC%81culoos%20latte%CC%81.jpg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      },
      {
        "id": "boissons-chaudes-28",
        "name": "Thé maison infusion",
        "price": 300,
        "priceLabel": "300 DA",
        "desc": "Thé ou infusion selon arrivage.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/the%CC%81%20maison%20infusion.jpeg",
        "model3d": null,
        "categoryId": "boissons-chaudes",
        "signature": false
      }
    ]
  },
  {
    "id": "boissons-fraiches",
    "group": "cold",
    "label": {
      "fr": "Boissons Fraîches",
      "ar": "مشروبات طازجة",
      "en": "Fresh Drinks"
    },
    "has3d": false,
    "items": [
      {
        "id": "boissons-fraiches-1",
        "name": "Sorbet de saison",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Sorbet rafraîchissant aux fruits.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/sorbet%20de%20saison.jpg",
        "model3d": null,
        "categoryId": "boissons-fraiches",
        "signature": false
      },
      {
        "id": "boissons-fraiches-2",
        "name": "Cocktail de fruits",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Cocktail de fruits frais mixés.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/cocktail%20de%20fruits.jpeg",
        "model3d": null,
        "categoryId": "boissons-fraiches",
        "signature": false
      },
      {
        "id": "boissons-fraiches-3",
        "name": "Eau minérale PM",
        "price": 100,
        "priceLabel": "100 DA",
        "desc": "Eau minérale petit modèle.",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-fraiches",
        "signature": false
      },
      {
        "id": "boissons-fraiches-4",
        "name": "Eau pétillante PM",
        "price": 150,
        "priceLabel": "150 DA",
        "desc": "Eau pétillante petit modèle.",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-fraiches",
        "signature": false
      },
      {
        "id": "boissons-fraiches-5",
        "name": "Canette",
        "price": 300,
        "priceLabel": "300 DA",
        "desc": "Canette",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-fraiches",
        "signature": false
      },
      {
        "id": "boissons-fraiches-6",
        "name": "Jus fraise",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Fraise fraîche.",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-fraiches",
        "signature": false
      }
    ]
  },
  {
    "id": "boissons-glacees",
    "group": "cold",
    "label": {
      "fr": "Boissons Glacées",
      "ar": "قهوة مثلجة",
      "en": "Iced Coffee"
    },
    "has3d": false,
    "items": [
      {
        "id": "boissons-glacees-1",
        "name": "Cold Brew",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Café infusé à froid pendant plusieurs heures.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/cold%20brew.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": true
      },
      {
        "id": "boissons-glacees-2",
        "name": "Iced Coffee",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Café glacé classique avec glaçons.",
        "image": null,
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": false
      },
      {
        "id": "boissons-glacees-3",
        "name": "Iced Matcha Latte Mangue",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Matcha glacé à la mangue.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/iced%20matcha%20latte%20mangue.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": true
      },
      {
        "id": "boissons-glacees-4",
        "name": "Iced Matcha Latte Fraise",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Matcha glacé à la fraise.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/iced%20matcha%20latte%20fraise.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": false
      },
      {
        "id": "boissons-glacees-5",
        "name": "Iced Latte Vanille",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Latte glacé à la vanille.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/iced%20latte%20vanille.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": false
      },
      {
        "id": "boissons-glacees-6",
        "name": "Iced Latte Noisette",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Latte glacé à la noisette.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/iced%20latte%20noisette.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": false
      },
      {
        "id": "boissons-glacees-7",
        "name": "Iced Latte Caramel",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Latte glacé au caramel.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/iced%20latte%20caramel.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": false
      },
      {
        "id": "boissons-glacees-8",
        "name": "White Mocha",
        "price": 550,
        "priceLabel": "550 DA",
        "desc": "Chocolat blanc et café glacé.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/white%20mocha.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": false
      },
      {
        "id": "boissons-glacees-9",
        "name": "Iced Cappuccino",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Cappuccino glacé mousseux.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/iced%20cappucinno.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": false
      },
      {
        "id": "boissons-glacees-10",
        "name": "Iced Mojito",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Mojito glacé très rafraîchissant.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/iced%20mojit.jpg",
        "model3d": null,
        "categoryId": "boissons-glacees",
        "signature": false
      }
    ]
  },
  {
    "id": "cocktails",
    "group": "cold",
    "label": {
      "fr": "Cocktail & Chill",
      "ar": "كوكتيل وموكتيل",
      "en": "Cocktails & Chill"
    },
    "has3d": false,
    "items": [
      {
        "id": "cocktails-1",
        "name": "Blue Bubble Hawaii",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "Curaçao bleu · citron · jus d'Ananas.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/bleu%20hawaii.jpg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": true
      },
      {
        "id": "cocktails-2",
        "name": "Bubble Piña Colada",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "Ananas · noix de coco · citron · jus d'Ananas.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/pina%20colada.jpeg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-3",
        "name": "Virgin Tropical",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Avocat · pomme · jus d'Ananas.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/virgin%20tropical%202.jpg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-4",
        "name": "Mojito classique",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Citron · menthe fraîche · soda.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/mojito%20classique.jpeg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-5",
        "name": "Mojito Fraise",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "Citron · menthe fraîche · arôme fraise.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/mojito%20fraise.jpg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-6",
        "name": "Mojito Framboise",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "Citron · menthe fraîche · arôme framboise.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/mojito%20framboise.jpg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-7",
        "name": "Mojito Fruits Rouges",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "Citron · menthe fraîche · fruits rouges.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/mojito%20aromatise%CC%81.jpeg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-8",
        "name": "Punch exotique",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Pomme · pêche · mangue · glaçons.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/peche%20exotique.jpeg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-9",
        "name": "Bora Bora",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Fruit de la passion · litchi · jus d'ananas.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/bora%20bora.jpeg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-10",
        "name": "Cocktail Dzira ✦",
        "price": 900,
        "priceLabel": "900 DA",
        "desc": "Degla · miel · zbib · lait entier.",
        "image": null,
        "model3d": null,
        "categoryId": "cocktails",
        "signature": true
      },
      {
        "id": "cocktails-11",
        "name": "Lavender Rain",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Lavande · citron · eau pétillante.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/lavender%20rain.jpg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-12",
        "name": "Royal Rose",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Citron · rose · soda.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/royal%20rose.jpg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-13",
        "name": "Lavender Flow",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Citron · lavande · soda.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/lavender%20flow.jpg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-14",
        "name": "Jasmine Garden",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Citron · jasmine · soda.",
        "image": null,
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-15",
        "name": "Angry Wave",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Blue Curaçao · citron · soda.",
        "image": null,
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-16",
        "name": "Sunrise",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Orange · citron · grenadine.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/sunrise.jpeg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-17",
        "name": "Power on",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Betterave · gingembre · citron · orange.",
        "image": null,
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-18",
        "name": "Healthy",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Orange · citron · miel · gingembre.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/healthy.jpeg",
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-19",
        "name": "Black Tiger",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Double Espresso · caramel · lait concentré.",
        "image": null,
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      },
      {
        "id": "cocktails-20",
        "name": "Eté Indien",
        "price": 650,
        "priceLabel": "650 DA",
        "desc": "Orange · noix de coco · citron · grenadine.",
        "image": null,
        "model3d": null,
        "categoryId": "cocktails",
        "signature": false
      }
    ]
  },
  {
    "id": "bubble-tea",
    "group": "cold",
    "label": {
      "fr": "Iced Bubble Tea",
      "ar": "بابل تي مثلج",
      "en": "Iced Bubble Tea"
    },
    "has3d": false,
    "items": [
      {
        "id": "bubble-tea-1",
        "name": "Bubble Tea Cerise",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Thé aux perles saveur cerise.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/bubble%20tea%20cerise.jpg",
        "model3d": null,
        "categoryId": "bubble-tea",
        "signature": false
      },
      {
        "id": "bubble-tea-2",
        "name": "Bubble Tea Mangue",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Thé aux perles saveur mangue.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/double%20tee%20mangue.jpeg",
        "model3d": null,
        "categoryId": "bubble-tea",
        "signature": false
      },
      {
        "id": "bubble-tea-3",
        "name": "Bubble Tea Pêche",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Thé aux perles saveur pêche.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/bubble%20tea%20peche.jpg",
        "model3d": null,
        "categoryId": "bubble-tea",
        "signature": false
      },
      {
        "id": "bubble-tea-4",
        "name": "Bubble Tea Pomme",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Thé aux perles saveur pomme.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/bubble%20tea%20pomme.jpg",
        "model3d": null,
        "categoryId": "bubble-tea",
        "signature": false
      },
      {
        "id": "bubble-tea-5",
        "name": "Bubble Pina Colada",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "",
        "image": null,
        "model3d": null,
        "categoryId": "bubble-tea",
        "signature": false
      },
      {
        "id": "bubble-tea-6",
        "name": "Bleu Bubble hawai",
        "price": 800,
        "priceLabel": "800 DA",
        "desc": "",
        "image": null,
        "model3d": null,
        "categoryId": "bubble-tea",
        "signature": false
      }
    ]
  },
  {
    "id": "instants-glaces",
    "group": "sweet",
    "label": {
      "fr": "Instants Glacés",
      "ar": "مثلجات",
      "en": "Ice Cream Sundaes"
    },
    "has3d": false,
    "items": [
      {
        "id": "instants-glaces-1",
        "name": "Coupe soleil",
        "price": 900,
        "priceLabel": "900 DA",
        "desc": "Glace vanille caramel salé et pistaches.",
        "image": null,
        "model3d": null,
        "categoryId": "instants-glaces",
        "signature": false
      },
      {
        "id": "instants-glaces-2",
        "name": "Délice d'été",
        "price": 1000,
        "priceLabel": "1 000 DA",
        "desc": "Glace fruits de saison et coulis de fruits.",
        "image": null,
        "model3d": null,
        "categoryId": "instants-glaces",
        "signature": false
      },
      {
        "id": "instants-glaces-3",
        "name": "Royal chocolat",
        "price": 1000,
        "priceLabel": "1 000 DA",
        "desc": "Glace chocolat Nutella et noisettes.",
        "image": null,
        "model3d": null,
        "categoryId": "instants-glaces",
        "signature": false
      },
      {
        "id": "instants-glaces-4",
        "name": "Belle Hélène",
        "price": 1000,
        "priceLabel": "1 000 DA",
        "desc": "Glace vanille banane et pâte pistache.",
        "image": null,
        "model3d": null,
        "categoryId": "instants-glaces",
        "signature": false
      },
      {
        "id": "instants-glaces-5",
        "name": "Love Dzira ✦",
        "price": 1300,
        "priceLabel": "1 300 DA",
        "desc": "Fruits au choix et fruits secs et chantilly.",
        "image": null,
        "model3d": null,
        "categoryId": "instants-glaces",
        "signature": true
      }
    ]
  },
  {
    "id": "milkshakes",
    "group": "cold",
    "label": {
      "fr": "Milkshakes",
      "ar": "ميلك شيك",
      "en": "Milkshakes"
    },
    "has3d": false,
    "items": [
      {
        "id": "milkshakes-1",
        "name": "Milkshake Chocolat",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Milkshake onctueux au chocolat.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/milkshake%20chocolat.jpeg",
        "model3d": null,
        "categoryId": "milkshakes",
        "signature": false
      },
      {
        "id": "milkshakes-2",
        "name": "Milkshake Banane",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Milkshake onctueux à la banane.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/milkshake%20banane.jpeg",
        "model3d": null,
        "categoryId": "milkshakes",
        "signature": false
      },
      {
        "id": "milkshakes-3",
        "name": "Milkshake Noisette",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Milkshake onctueux à la noisette.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/milkshake%20noisette.jpeg",
        "model3d": null,
        "categoryId": "milkshakes",
        "signature": false
      },
      {
        "id": "milkshakes-4",
        "name": "Milkshake Caramel",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Milkshake onctueux au caramel.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/milkshake%20caramel.jpeg",
        "model3d": null,
        "categoryId": "milkshakes",
        "signature": false
      },
      {
        "id": "milkshakes-5",
        "name": "Milkshake Cheesecake",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Milkshake onctueux saveur cheesecake.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/milkshake%20chocolat.jpeg",
        "model3d": null,
        "categoryId": "milkshakes",
        "signature": false
      },
      {
        "id": "milkshakes-6",
        "name": "Milkshake Vanille",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Milkshake onctueux à la vanille.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/milkshake%20vanille.jpeg",
        "model3d": null,
        "categoryId": "milkshakes",
        "signature": false
      },
      {
        "id": "milkshakes-7",
        "name": "Milkshake Pistache fleur de sel",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Milkshake pistache et fleur de sel.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/milshake%20pistache%20fleur%20de%20sel.jpg",
        "model3d": null,
        "categoryId": "milkshakes",
        "signature": false
      }
    ]
  },
  {
    "id": "patisseries",
    "group": "sweet",
    "label": {
      "fr": "Pâtisseries",
      "ar": "حلويات ومعجنات",
      "en": "Pastries"
    },
    "has3d": false,
    "items": [
      {
        "id": "patisseries-1",
        "name": "Fondant chocolat",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Cœur fondant au chocolat.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/fondant%20chocolat.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": true
      },
      {
        "id": "patisseries-2",
        "name": "Tarte Chocolat Banane",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Tartelette chocolat et banane.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/tarte%20chocolat%20banane.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-3",
        "name": "Gâteau au chocolat",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Part de gâteau au chocolat maison.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/gateau%20chocolat.jpeg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-4",
        "name": "Red Velvet",
        "price": 550,
        "priceLabel": "550 DA",
        "desc": "Gâteau Red Velvet classique.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Ga%CC%82teau%20Red%20Velvet%20classique..jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-5",
        "name": "Fourrée au caramel",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Pâtisserie fourrée au caramel.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Pa%CC%82tisserie%20fourre%CC%81e%20au%20caramel..jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-6",
        "name": "Saint Sébastien",
        "price": 650,
        "priceLabel": "650 DA",
        "desc": "Cheesecake façon Saint Sébastien.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/saint%20sebastien.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-7",
        "name": "Bourdaloue pomme",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Tarte aux pommes Bourdaloue.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Bourdaloue%20pomme.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-8",
        "name": "Crème brûlée",
        "price": 550,
        "priceLabel": "550 DA",
        "desc": "Crème brûlée à la vanille.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/creme%20brule%CC%81e.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-9",
        "name": "Tiramisu",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Tiramisu aux parfums variés.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/tiramisu.jpeg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-10",
        "name": "Cheesecake",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Cheesecake onctueux classique.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/cheesecake.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-11",
        "name": "Cheesecake Lotus",
        "price": 550,
        "priceLabel": "550 DA",
        "desc": "Cheesecake au biscuit Lotus Spéculoos.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/cheesecake%20lotus.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-12",
        "name": "Cheesecake Pistache",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Cheesecake à la pistache.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/cheesecake%20pistache.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-13",
        "name": "Cheesecake Oreo",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "Cheesecake aux biscuits Oreo.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/cheesecake%20oreo.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-14",
        "name": "Mousse au chocolat",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Mousse au chocolat légère.",
        "image": null,
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-15",
        "name": "Tarte au citron",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Tartelette au citron meringuée.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/tarte%20au%20citron.jpeg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-16",
        "name": "Flan",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Flan pâtissier traditionnel.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/flan.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-17",
        "name": "Trio douceurs orientales",
        "price": 1000,
        "priceLabel": "1 000 DA",
        "desc": "Assortiment de pâtisseries orientales.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Trio%20douceurs%20orientales.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      },
      {
        "id": "patisseries-18",
        "name": "Fraisier",
        "price": 700,
        "priceLabel": "700 DA",
        "desc": "Cœur au fraise.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/fraisier.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": true
      },
      {
        "id": "patisseries-19",
        "name": "Tarte au fraise",
        "price": 600,
        "priceLabel": "600 DA",
        "desc": "",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/tarte%20au%20fraise.jpg",
        "model3d": null,
        "categoryId": "patisseries",
        "signature": false
      }
    ]
  },
  {
    "id": "viennoiseries",
    "group": "sweet",
    "label": {
      "fr": "Viennoiseries",
      "ar": "معجنات الصباح",
      "en": "Viennoiseries"
    },
    "has3d": false,
    "items": [
      {
        "id": "viennoiseries-1",
        "name": "Croissant Parfumé",
        "price": 200,
        "priceLabel": "200 DA",
        "desc": "Viennoiserie parfumée maison.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/croissant%20Parfume%CC%81.jpg",
        "model3d": null,
        "categoryId": "viennoiseries",
        "signature": false
      },
      {
        "id": "viennoiseries-2",
        "name": "Croissant au Beurre",
        "price": 150,
        "priceLabel": "150 DA",
        "desc": "Croissant classique pur beurre.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Croissant%20classique%20pur%20beurre..jpg",
        "model3d": null,
        "categoryId": "viennoiseries",
        "signature": false
      },
      {
        "id": "viennoiseries-3",
        "name": "Pain au Chocolat",
        "price": 150,
        "priceLabel": "150 DA",
        "desc": "Pain au chocolat pur beurre.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/pain%20chocolat.jpg",
        "model3d": null,
        "categoryId": "viennoiseries",
        "signature": false
      },
      {
        "id": "viennoiseries-4",
        "name": "Trio Makrout",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Trois pièces de Makrout traditionnel.",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/Trois%20pie%CC%80ces%20de%20Makrout%20traditionnel.png",
        "model3d": null,
        "categoryId": "viennoiseries",
        "signature": false
      },
      {
        "id": "viennoiseries-5",
        "name": "Kounafa",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "",
        "image": "https://pub-a6f3892da45a4251bce1aed37a3c516a.r2.dev/kounafa.png",
        "model3d": null,
        "categoryId": "viennoiseries",
        "signature": false
      }
    ]
  },
  {
    "id": "options",
    "group": "extras",
    "label": {
      "fr": "Options & Suppléments",
      "ar": "إضافات",
      "en": "Extras & Add-ons"
    },
    "has3d": false,
    "items": [
      {
        "id": "options-1",
        "name": "Crème fouettée",
        "price": 200,
        "priceLabel": "200 DA",
        "desc": "Supplément chantilly maison.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      },
      {
        "id": "options-2",
        "name": "Pistache",
        "price": 250,
        "priceLabel": "250 DA",
        "desc": "Supplément de pistaches concassées.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      },
      {
        "id": "options-3",
        "name": "Amande grillée",
        "price": 250,
        "priceLabel": "250 DA",
        "desc": "Supplément d'amandes grillées.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      },
      {
        "id": "options-4",
        "name": "Spéculoos",
        "price": 250,
        "priceLabel": "250 DA",
        "desc": "Supplément de brisures de Spéculoos.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      },
      {
        "id": "options-5",
        "name": "Pâte à tartiner",
        "price": 300,
        "priceLabel": "300 DA",
        "desc": "Supplément de pâte à tartiner.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      },
      {
        "id": "options-6",
        "name": "Lait végétal",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Option pour remplacer le lait par du lait végétal.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      },
      {
        "id": "options-7",
        "name": "1 Fruit",
        "price": 200,
        "priceLabel": "200 DA",
        "desc": "Portion de fruit supplémentaire.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      },
      {
        "id": "options-8",
        "name": "Miel ou Sirop d'érable",
        "price": 400,
        "priceLabel": "400 DA",
        "desc": "Supplément miel ou sirop d'érable.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      },
      {
        "id": "options-9",
        "name": "Supplément chocolat",
        "price": 500,
        "priceLabel": "500 DA",
        "desc": "Type Bueno, Mars ou KitKat.",
        "image": null,
        "model3d": null,
        "categoryId": "options",
        "signature": false
      }
    ]
  }
];

export const ALL_MENU_ITEMS: MenuItem[] = MENU_CATEGORIES.flatMap((c) => c.items);

export const SIGNATURE_ITEMS: MenuItem[] = ALL_MENU_ITEMS.filter((it) => it.signature);

export const ITEMS_WITH_3D: MenuItem[] = ALL_MENU_ITEMS.filter((it) => Boolean(it.model3d));

export const MENU_STATS = {
  categories: MENU_CATEGORIES.length,
  items: ALL_MENU_ITEMS.length,
  models3d: ITEMS_WITH_3D.length,
  verifiedPhotos: new Set(ALL_MENU_ITEMS.map((i) => i.image).filter(Boolean)).size,
};
