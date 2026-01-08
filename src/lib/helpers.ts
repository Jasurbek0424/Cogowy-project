import { Product, FilterState, SortOption } from './types';

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function calculateDiscount(price: number, oldPrice: number): number {
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  return products.filter((product) => {
    // Category filter
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
      return false;
    }

    // Brand filter
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false;
    }

    // Price range filter
    if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
      return false;
    }

    // In stock filter
    if (filters.inStock && !product.inStock) {
      return false;
    }

    // Rating filter
    if (filters.rating !== null && product.rating < filters.rating) {
      return false;
    }

    return true;
  });
}

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const sorted = [...products];

  switch (sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.sort((a, b) => (b.tags?.includes('New') ? 1 : 0) - (a.tags?.includes('New') ? 1 : 0));
    case 'popular':
    default:
      return sorted.sort((a, b) => (b.tags?.includes('Top') ? 1 : 0) - (a.tags?.includes('Top') ? 1 : 0));
  }
}

export function searchProducts(products: Product[], query: string): Product[] {
  const lowercaseQuery = query.toLowerCase().trim();
  
  if (!lowercaseQuery) return products;

  return products.filter((product) => {
    return (
      product.title.toLowerCase().includes(lowercaseQuery) ||
      product.shortDescription.toLowerCase().includes(lowercaseQuery) ||
      product.brand.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      product.tags?.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
    );
  });
}

export function getPriceRange(products: Product[]): [number, number] {
  if (products.length === 0) return [0, 100000];
  
  const prices = products.map((p) => p.price);
  return [Math.min(...prices), Math.max(...prices)];
}

export function getUniqueCategories(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.category))];
}

export function getUniqueBrands(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.brand))];
}
