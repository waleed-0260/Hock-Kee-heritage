export type MenuCategory =
  | "Kopi & Teh"
  | "Toast & Pastries"
  | "Nasi"
  | "Noodles"
  | "Mains"
  | "Light Bites"
  | "Cold Drinks";

export interface MenuItem {
  id: string;
  name: string;
  nameChinese?: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  heritageSignature?: boolean;
  medanPasarExclusive?: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: MenuCategory;
}
