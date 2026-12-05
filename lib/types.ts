export type Car = {
  id: string;
  slug: string;
  make: string;
  name: string;
  year: number;
  price: number;
  mileage: number;
  engine: string;
  gearbox: string;
  body: string;
  color: string;
  condition: string;
  description?: string;
  regPlate?: string;
  ulez?: boolean;
  features?: string;
  images?: string;
  imageUrl: string | null;
  sold: boolean;
  order: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory?: string;
  price: number;
  oldPrice?: number | null;
  description?: string;
  material?: string;
  dimensions?: string;
  color?: string;
  icon: string;
  imageUrl: string | null;
  images?: string;
  features?: string;
  inStock: boolean;
  featured?: boolean;
  order: number;
};

export type CarFilter = { 
  make?: string; 
  body?: string; 
  maxPrice?: number; 
  condition?: string 
};