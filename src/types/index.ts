export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  icon?: string;
  rating?: number;
  reviewCount?: number;
  description: string;
  category: string;
  size?: string;
  material?: string;
  colors?: string[];
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestseller?: boolean;
}

export interface Category {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  count: number;
}
