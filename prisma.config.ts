import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Prisma Migrate requires your unpooled connection string to create tables
    url: env("DIRECT_URL") || env("DATABASE_URL"),
  },
});
