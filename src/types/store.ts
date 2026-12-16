export type ProductCategory =
  | "100% Natural Cold Pressed Juice"
  | "Plant Based Milk"
  | "Artisan Juice";

export interface ProductVariant {
  id: string;
  label: string;
  price: number | null;
}

export interface ProductItem {
  id: string;
  slotNumber: number;
  slug: string;
  name: string | null;
  category: ProductCategory;
  price: number | null;
  description: string | null;
  image: string;
  inStock: boolean;
  featured: boolean;
  variants: ProductVariant[];
}

export interface TestimonialItem {
  id: string;
  customerName?: string;
  quote?: string;
  avatar?: string;
  roleOrLabel?: string;
  /** Foto/screenshot testimoni (disarankan rasio 1080x1350) */
  image?: string;
  /** Alt text untuk foto testimoni */
  alt?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  slotNumber: number;
  productName: string;
  category: ProductCategory;
  variantId?: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  image: string;
}
