import type { Car, Product } from "../lib/types";

type SeedCar = Omit<Car, "id">;
type SeedProduct = Omit<Product, "id">;

const car = (o: Omit<SeedCar, "imageUrl" | "sold" | "gearbox" | "order">, order: number): SeedCar => ({
  ...o, gearbox: "Automatic", imageUrl: null, sold: false, order,
});

export const seedCars: SeedCar[] = [
  car({ slug: "toyota-camry-2019", make: "Toyota", name: "Camry XLE", year: 2019, price: 24500000, mileage: 38000, engine: "2.5L 4-cyl petrol", body: "Sedan", color: "Pearl white", condition: "Foreign used" }, 1),
  car({ slug: "toyota-corolla-2020", make: "Toyota", name: "Corolla LE", year: 2020, price: 19800000, mileage: 29000, engine: "1.8L petrol", body: "Sedan", color: "Silver", condition: "Foreign used" }, 2),
  car({ slug: "honda-accord-2018", make: "Honda", name: "Accord Sport", year: 2018, price: 18500000, mileage: 52000, engine: "2.4L petrol", body: "Sedan", color: "Black", condition: "Foreign used" }, 3),
  car({ slug: "toyota-highlander-2018", make: "Toyota", name: "Highlander XLE", year: 2018, price: 32000000, mileage: 61000, engine: "3.5L V6 petrol", body: "SUV", color: "Dark grey", condition: "Foreign used" }, 4),
  car({ slug: "lexus-rx350-2017", make: "Lexus", name: "RX 350", year: 2017, price: 33500000, mileage: 58000, engine: "3.5L V6 petrol", body: "SUV", color: "Black", condition: "Foreign used" }, 5),
  car({ slug: "toyota-rav4-2019", make: "Toyota", name: "RAV4 XLE", year: 2019, price: 29000000, mileage: 44000, engine: "2.5L petrol", body: "SUV", color: "Blue", condition: "Nigerian used" }, 6),
  car({ slug: "mercedes-c300-2017", make: "Mercedes-Benz", name: "C300", year: 2017, price: 27000000, mileage: 63000, engine: "2.0L turbo petrol", body: "Sedan", color: "White", condition: "Foreign used" }, 7),
  car({ slug: "toyota-sienna-2016", make: "Toyota", name: "Sienna XLE", year: 2016, price: 22500000, mileage: 78000, engine: "3.5L V6 petrol", body: "Van", color: "Silver", condition: "Nigerian used" }, 8),
];

const prod = (slug: string, name: string, category: string, price: number, icon: string, order: number): SeedProduct => ({
  slug, name, category, price, icon, imageUrl: null, inStock: true, order,
});

export const seedProducts: SeedProduct[] = [
  prod("royal-upholstered-bed", "Royal Upholstered Bed Frame (6x6)", "Beds", 385000, "bed", 1),
  prod("wooden-storage-bed", "Wooden Bed Frame with Storage", "Beds", 295000, "bed", 2),
  prod("orthopedic-mattress", "Orthopedic Mattress, 10 inch", "Mattresses", 210000, "mat", 3),
  prod("memory-foam-mattress", "Memory Foam Mattress, 12 inch", "Mattresses", 275000, "mat", 4),
  prod("hotel-style-pillows", "Hotel-Style Pillows (pair)", "Pillows", 24000, "pil", 5),
  prod("memory-foam-pillow", "Memory Foam Pillow", "Pillows", 18500, "pil", 6),
  prod("gold-base-table-lamp", "Gold-Base Table Lamp", "Decor", 32000, "lam", 7),
  prod("ceramic-vase-set", "Ceramic Vase Set", "Decor", 28000, "vas", 8),
];
