import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

function getDatasourceUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) return undefined;
  let updated = url;
  if (!updated.includes('connect_timeout=')) {
    updated += `${updated.includes('?') ? '&' : '?'}connect_timeout=15`;
  }
  if (!updated.includes('pool_timeout=')) {
    updated += `${updated.includes('?') ? '&' : '?'}pool_timeout=25`;
  }
  return updated;
}

export const prisma = globalForPrisma.prisma || new PrismaClient({
  // Extend connection timeout for serverless cold starts (e.g. Neon scale-to-zero)
  datasourceUrl: getDatasourceUrl(),
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;