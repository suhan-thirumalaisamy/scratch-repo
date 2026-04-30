import "dotenv/config";
import { PrismaClient } from "@/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

function getPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  
  if (!connectionString) {
    // For build time, create a dummy adapter
    const pool = new Pool({ connectionString: "postgresql://dummy:dummy@localhost/dummy" });
    const adapter = new PrismaPg({ pool });
    return new PrismaClient({ adapter });
  }

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg({ pool });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma || getPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
