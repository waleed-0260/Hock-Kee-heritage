import { MenuItem } from "@/types/menu";
import { PLACEHOLDER_IMAGE } from "./image";

export const menuItems: MenuItem[] = [
  // Kopi & Teh
  {
    id: "kopi-o",
    name: "Kopi-O",
    nameChinese: "黑咖啡",
    description:
      "Charcoal-roasted Nanyang coffee, brewed dark and sweet the old way — no milk, no fuss, just memory in a cup.",
    price: 2.8,
    category: "Kopi & Teh",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
  },
  {
    id: "kopi-c",
    name: "Kopi-C",
    nameChinese: "咖啡",
    description:
      "Our charcoal kopi softened with evaporated milk — the balance every kopitiam regular has an opinion about.",
    price: 3.2,
    category: "Kopi & Teh",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
  },
  {
    id: "kopi",
    name: "Kopi",
    nameChinese: "咖啡",
    description: "Sweetened with condensed milk, rich and full-bodied — the kopitiam classic.",
    price: 3.0,
    category: "Kopi & Teh",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
  },
  {
    id: "teh-tarik",
    name: "Teh Tarik",
    nameChinese: "拉茶",
    description: "Pulled tall and frothy, steeped strong — a little theatre in every cup.",
    price: 3.5,
    category: "Kopi & Teh",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "teh-o",
    name: "Teh-O",
    nameChinese: "红茶",
    description: "Black tea, lightly sweetened, no milk — clean and comforting.",
    price: 2.8,
    category: "Kopi & Teh",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "milo-ais",
    name: "Milo Ais",
    nameChinese: "美禄冰",
    description: "Cold, malty, and a little nostalgic — the drink of every school canteen memory.",
    price: 4.0,
    category: "Kopi & Teh",
    image: PLACEHOLDER_IMAGE,
  },

  // Toast & Pastries
  {
    id: "charcoal-polo-bun",
    name: "Charcoal Polo Bun",
    nameChinese: "炭烧菠萝包",
    description:
      "Our signature — crisp charcoal-baked crust, soft warm centre, split and buttered fresh to order.",
    price: 5.5,
    category: "Toast & Pastries",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
    medanPasarExclusive: true,
  },
  {
    id: "kaya-butter-toast",
    name: "Kaya Butter Toast",
    nameChinese: "牛油咖椰面包",
    description:
      "Charcoal-grilled thick toast, thick-cut butter, and pandan kaya spread edge to edge.",
    price: 4.8,
    category: "Toast & Pastries",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
  },
  {
    id: "half-boiled-eggs",
    name: "Half-Boiled Eggs",
    nameChinese: "半熟蛋",
    description: "Soft, silky eggs with a dash of dark soy and white pepper — the kopitiam breakfast trio, completed.",
    price: 4.0,
    category: "Toast & Pastries",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "peanut-butter-toast",
    name: "Peanut Butter Toast",
    nameChinese: "花生面包",
    description: "Charcoal toast piled generously with coarse peanut butter.",
    price: 4.5,
    category: "Toast & Pastries",
    image: PLACEHOLDER_IMAGE,
  },

  // Nasi
  {
    id: "nasi-lemak",
    name: "Nasi Lemak",
    nameChinese: "椰浆饭",
    description:
      "Coconut rice, sambal, fried anchovies, peanuts and egg — the flagship's curated take on a national favourite.",
    price: 12.5,
    category: "Nasi",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
    medanPasarExclusive: true,
  },
  {
    id: "nasi-lemak-rendang",
    name: "Nasi Lemak with Chicken Rendang",
    nameChinese: "椰浆饭 (仁当鸡)",
    description: "Our nasi lemak, elevated with slow-braised chicken rendang, deeply spiced and tender.",
    price: 16.0,
    category: "Nasi",
    image: PLACEHOLDER_IMAGE,
    medanPasarExclusive: true,
  },
  {
    id: "chicken-chop-rice",
    name: "Chicken Chop Rice",
    nameChinese: "鸡扒饭",
    description: "Pan-seared chicken chop, black pepper sauce, rice and a fried egg on the side.",
    price: 14.0,
    category: "Nasi",
    image: PLACEHOLDER_IMAGE,
  },

  // Noodles
  {
    id: "chicken-noodle-soup",
    name: "Chicken Noodle Soup",
    nameChinese: "鸡肉汤面",
    description: "A clear, slow-simmered broth over springy noodles and tender shredded chicken.",
    price: 11.0,
    category: "Noodles",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
  },
  {
    id: "laksa",
    name: "Laksa",
    nameChinese: "叻沙",
    description: "Rich, spiced coconut broth, thick rice noodles, prawns and a soft-boiled egg.",
    price: 13.5,
    category: "Noodles",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
  },
  {
    id: "wantan-mee",
    name: "Wantan Mee",
    nameChinese: "云吞面",
    description: "Springy egg noodles tossed in dark soy, served with dumplings and char siu.",
    price: 12.0,
    category: "Noodles",
    image: PLACEHOLDER_IMAGE,
  },

  // Mains
  {
    id: "hainanese-chicken-chop",
    name: "Hainanese Chicken Chop",
    nameChinese: "海南鸡扒",
    description: "Old-school breaded chicken chop with a tangy Hainanese-style sauce, peas and fries.",
    price: 17.0,
    category: "Mains",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "curry-chicken",
    name: "Curry Chicken with Rice",
    nameChinese: "咖喱鸡饭",
    description: "Home-style curry, slow-simmered with potatoes, served over steamed rice.",
    price: 15.0,
    category: "Mains",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "assam-fish",
    name: "Assam Fish",
    nameChinese: "亚参鱼",
    description: "Tamarind-sour and spiced, a Nanyang classic — the Medan Pasar curated version.",
    price: 18.0,
    category: "Mains",
    image: PLACEHOLDER_IMAGE,
    medanPasarExclusive: true,
  },

  // Light Bites
  {
    id: "curry-puff",
    name: "Curry Puff",
    nameChinese: "咖喱角",
    description: "Flaky pastry, warm spiced potato and chicken filling — a kopitiam teatime staple.",
    price: 4.5,
    category: "Light Bites",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "otak-otak",
    name: "Otak-Otak",
    nameChinese: "乌达乌达",
    description: "Grilled spiced fish custard wrapped in banana leaf — smoky and fragrant.",
    price: 6.0,
    category: "Light Bites",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "kaya-toast-set",
    name: "Kaya Toast Set",
    nameChinese: "咖椰面包套餐",
    description: "Kaya butter toast, half-boiled eggs and a kopi — the full kopitiam morning ritual.",
    price: 9.9,
    category: "Light Bites",
    image: PLACEHOLDER_IMAGE,
    heritageSignature: true,
  },

  // Cold Drinks
  {
    id: "iced-lemon-tea",
    name: "Iced Lemon Tea",
    nameChinese: "柠檬冰茶",
    description: "Brewed black tea, fresh lemon, over ice — bright and refreshing.",
    price: 4.0,
    category: "Cold Drinks",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "iced-kopi-c",
    name: "Iced Kopi-C",
    nameChinese: "冰咖啡",
    description: "Our charcoal Kopi-C, chilled over ice — same soul, cooler mood.",
    price: 3.8,
    category: "Cold Drinks",
    image: PLACEHOLDER_IMAGE,
  },
  {
    id: "chin-chow",
    name: "Chin Chow Drink",
    nameChinese: "仙草水",
    description: "Grass jelly in a lightly sweetened syrup, served cold — an old-school favourite.",
    price: 4.5,
    category: "Cold Drinks",
    image: PLACEHOLDER_IMAGE,
  },
];

export const menuCategories = [
  "Kopi & Teh",
  "Toast & Pastries",
  "Nasi",
  "Noodles",
  "Mains",
  "Light Bites",
  "Cold Drinks",
] as const;

export const signatureItems = menuItems.filter((item) =>
  ["charcoal-polo-bun", "kaya-butter-toast", "kopi", "nasi-lemak", "chicken-noodle-soup", "laksa"].includes(item.id)
);
