# Applywise

Keeps job applications in one place: stages, resume versions, notes and follow-up reminders.

**Stack:** React, NestJS, PostgreSQL, Prisma, Playwright, TypeScript.

## Structure

| Path | Purpose |
| --- | --- |
| `apps/web` | React client (placeholder) |
| `apps/api` | NestJS server |
| `packages/contracts` | Zod schemas and types shared by the client and the server |
| `e2e` | Playwright tests (placeholder) |

## Getting started

Requires Node.js 26, pnpm 12 and a running Docker.

```sh
pnpm install
cp .env.example .env
pnpm db:up
pnpm db:migrate
pnpm dev
```

The API answers at http://localhost:3000/api/health. Stop the database with `docker compose down`; the data stays.

Checks: `pnpm build`, `pnpm typecheck`, `pnpm test`.
