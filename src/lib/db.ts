// import { prisma } from "./db";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
// import { PrismaPg } from "@prisma/adapter-pg";
// import { PrismaClient } from "@prisma/client";

const adapter = () => {
  return new PrismaClient({
    adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL! }),
  });
};

declare const globalThis: {
  prismaGlobal: ReturnType<typeof adapter>;
} & typeof global;

const db = globalThis.prismaGlobal ?? adapter();

export default db;

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = db;
