import { PrismaClient } from "@prisma/client";

// In development, Next.js hot-reloads files, which would normally create a
// new PrismaClient on every save and exhaust your database connections.
// This pattern reuses a single client across reloads.

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
