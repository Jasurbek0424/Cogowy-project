export interface Product {
  id: string;
  slug: string;
  title: string;
  category: string;
  brand: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  shortDescription: string;
  description: string;
  specs: { key: string; value: string }[];
  inStock: boolean;
  tags?: string[];
}

export interface Category {
  slug: string;
  name: string;
  image: string;
  description?: string;
  productCount: number;
}

export interface Brand {
  slug: string;
  name: string;
  logo: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  productId: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
}

export interface FilterState {
  categories: string[];
  brands: string[];
  priceRange: [number, number];
  inStock: boolean;
  rating: number | null;
}

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
