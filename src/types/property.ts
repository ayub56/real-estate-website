export interface Property {
  id: string;
  title: string;
  description: string;
  link: string;
  publishDate: string;
  location: string;
  image?: string;
  price?: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: string;
  featured?: boolean;
}

export interface PropertyFilters {
  location?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  bedrooms?: number;
  sortBy?: 'publishDate' | 'price' | 'title';
  sortOrder?: 'asc' | 'desc';
}