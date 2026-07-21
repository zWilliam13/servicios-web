import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

declare global {
  var __prisma: PrismaClient | undefined;
}

function createPrismaClient() {
  // DATABASE_POOL_MAX es opcional: solo se usa para acotar el pool en entornos
  // de base de datos limitados (p. ej. `npx prisma dev` en desarrollo local).
  // En producción, sin la variable definida, pg usa su propio default (10).
  const poolMax = process.env.DATABASE_POOL_MAX
    ? Number(process.env.DATABASE_POOL_MAX)
    : undefined;
  const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    ...(poolMax ? { max: poolMax } : {}),
  });
  return new PrismaClient({ adapter });
}

export const prisma = globalThis.__prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.__prisma = prisma;
}
