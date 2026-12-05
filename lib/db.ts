import { PrismaClient } from "@prisma/client";

const g = globalThis as unknown as { prisma?: InstanceType<typeof PrismaClient> };

export function getPrisma() {
  if (!g.prisma) g.prisma = new PrismaClient();
  return g.prisma;
}
