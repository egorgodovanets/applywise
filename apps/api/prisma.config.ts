import { existsSync } from 'node:fs';
import { defineConfig } from '@prisma/prisma7/config';

// The Prisma CLI runs outside NestJS, so it has to read .env by itself.
const envFile = new URL('../../.env', import.meta.url);
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // Generating the client needs no database, so a missing URL is fine until a migration runs.
  datasource: { url: process.env.DATABASE_URL ?? '' },
});
