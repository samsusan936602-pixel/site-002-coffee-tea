export interface ProductVariant { id: string; title: string; price: number; available: boolean; }
export interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }
export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  price: number;
  images: string[];
  category: string;
  categorySlug: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  variants: ProductVariant[];
  materials: string[];
  specs: Record<string, string>;
  shippingInfo: string;
  returnsInfo: string;
  reviews: Review[];
}
