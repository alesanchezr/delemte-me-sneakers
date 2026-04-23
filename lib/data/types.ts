import type { Locale } from "@/src/i18n/routing";

export type LocalizedString = Record<Locale, string>;

export type ProductImage = {
  src: string;
  alt: LocalizedString;
};

export type Product = {
  id: string;
  slug: string;
  brand: string;
  category: "runner" | "court" | "lifestyle" | "high-top";
  price: number;
  currency: "USD";
  sizes: number[];
  colorway: LocalizedString;
  name: LocalizedString;
  description: LocalizedString;
  images: ProductImage[];
  featured?: boolean;
  bestseller?: boolean;
  newArrival?: boolean;
};
