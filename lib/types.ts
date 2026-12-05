export type Car = {
  id: string; slug: string; make: string; name: string; year: number;
  price: number; mileage: number; engine: string; body: string; color: string;
  condition: string; gearbox: string; imageUrl: string | null; sold: boolean; order: number;
};

export type Product = {
  id: string; slug: string; name: string; category: string; price: number;
  icon: string; imageUrl: string | null; inStock: boolean; order: number;
};

export type CarFilter = { make?: string; body?: string; maxPrice?: number; condition?: string };
