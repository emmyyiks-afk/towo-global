import { seedCars, seedProducts } from "@/prisma/seed-data";
import type { Car, CarFilter, Product } from "./types";

// If the database is not set up yet (or is empty), the site falls back to the
// sample data so it never shows a blank page while you are getting started.
const sampleCars = (): Car[] => seedCars.map((c) => ({ ...c, id: c.slug }));
const sampleProducts = (): Product[] => seedProducts.map((p) => ({ ...p, id: p.slug }));

async function prisma() {
  const { getPrisma } = await import("./db");
  return getPrisma();
}

const hasFilter = (f: CarFilter) => Boolean(f.make || f.body || f.maxPrice || f.condition);

function filterCars(list: Car[], f: CarFilter) {
  return list.filter(
    (c) =>
      (!f.make || c.make.toLowerCase() === f.make.toLowerCase()) &&
      (!f.body || c.body === f.body) &&
      (!f.condition || c.condition === f.condition) &&
      (!f.maxPrice || c.price <= f.maxPrice),
  );
}

export async function getCars(f: CarFilter = {}): Promise<Car[]> {
  try {
    const db = await prisma();
    const total = await db.car.count();
    if (total === 0) return filterCars(sampleCars(), f);
    const where: Record<string, unknown> = { sold: false };
    if (f.make) where.make = f.make;
    if (f.body) where.body = f.body;
    if (f.condition) where.condition = f.condition;
    if (f.maxPrice) where.price = { lte: f.maxPrice };
    return (await db.car.findMany({ where, orderBy: { order: "asc" } })) as unknown as Car[];
  } catch {
    if (!hasFilter(f)) console.warn("[towo] Database not ready. Showing sample cars. Run: npm run db:push && npm run db:seed");
    return filterCars(sampleCars(), f);
  }
}

export async function getCar(slug: string): Promise<Car | null> {
  try {
    const db = await prisma();
    const found = (await db.car.findUnique({ where: { slug } })) as unknown as Car | null;
    if (found) return found;
    if ((await db.car.count()) > 0) return null;
  } catch {}
  return sampleCars().find((c) => c.slug === slug) ?? null;
}

export async function getProducts(category?: string): Promise<Product[]> {
  const filter = (l: Product[]) => l.filter((p) => !category || p.category === category);
  try {
    const db = await prisma();
    if ((await db.product.count()) === 0) return filter(sampleProducts());
    return (await db.product.findMany({
      where: category ? { category } : {},
      orderBy: { order: "asc" },
    })) as unknown as Product[];
  } catch {
    return filter(sampleProducts());
  }
}

export async function getProduct(slug: string): Promise<Product | null> {
  try {
    const db = await prisma();
    const found = (await db.product.findUnique({ where: { slug } })) as unknown as Product | null;
    if (found) return found;
    if ((await db.product.count()) > 0) return null;
  } catch {}
  return sampleProducts().find((p) => p.slug === slug) ?? null;
}
