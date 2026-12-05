import { PrismaClient } from "@prisma/client";
import { seedCars, seedProducts } from "./seed-data";

const prisma = new PrismaClient();

async function main() {
  for (const c of seedCars) {
    await prisma.car.upsert({ where: { slug: c.slug }, update: c, create: c });
  }
  for (const p of seedProducts) {
    await prisma.product.upsert({ where: { slug: p.slug }, update: p, create: p });
  }
  console.log(`Seeded ${seedCars.length} cars and ${seedProducts.length} home products.`);
}

main().finally(() => prisma.$disconnect());
