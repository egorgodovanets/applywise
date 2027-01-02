# Applywise

Job application tracker and a learning project: Claude writes the code, the owner must be able to explain every line of it. Talk to the owner in Russian; code, comments, commits and docs are in English.

## Structure

- `apps/web`: React + Vite client (placeholder)
- `apps/api`: NestJS server; `src/<feature>` holds a module, controller and service, HTTP tests are in `test`, the database schema and migrations in `prisma`
- `packages/contracts`: Zod schemas and types shared by web and api
- `e2e`: Playwright tests (placeholder)

## Commands

- `pnpm install`: needs Node.js 26 and pnpm 12
- `pnpm dev`: start PostgreSQL in Docker and the API in watch mode on port 3000; needs `.env`, copied from `.env.example`, and a running Docker. Restart it after changing `packages/contracts`
- `pnpm db:migrate --name <name>`: create a migration from `schema.prisma` and apply it; without `--name`, apply the pending ones
- `pnpm db:up`: start only PostgreSQL. `docker compose down` stops it and keeps the data; adding `-v` deletes the data, so ask first
- `pnpm build`: build all packages; run it before using `packages/contracts` from another package, which imports its `dist`
- `pnpm typecheck`: check types in all packages
- `pnpm test`: unit and HTTP tests, no database needed; one file: `pnpm --filter @applywise/api test src/config/env.spec.ts`

Update this list in the same pull request that adds or changes a command.

## Rules

- Stay on TypeScript 6.0: typescript-eslint does not support 7 yet.
- Use Prisma 7, not 8, whose API is different. The CLI package is `@prisma/prisma7`, because `prisma` installs version 8.
- Read settings through `ConfigService`, never `process.env` (`prisma.config.ts` is the exception: it runs outside NestJS); a new variable goes into `apps/api/src/config/env.ts` and `.env.example`.
- Change the shape of API data only in `packages/contracts`; infer types from the schemas instead of writing them by hand.
- Import the Prisma client from `src/generated/prisma`; that folder is generated and not committed.
- Never edit an applied migration; create a new one.
- Filter every query for user data by `userId`. Someone else's record is a 404, not a 403.
- In e2e tests, find elements by role or label, not by CSS, and never wait for a fixed time.

## Done means

- `pnpm build`, `pnpm typecheck` and `pnpm test` pass, and new behaviour has a test.
- The summary says what changed, why it was done this way and which alternatives were rejected.
