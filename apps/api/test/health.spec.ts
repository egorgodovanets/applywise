import { healthSchema } from '@applywise/contracts';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterEach, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import { PrismaService } from '../src/database/prisma.service.js';

describe('GET /api/health', () => {
  let app: INestApplication;

  async function startApp(prisma?: Partial<PrismaService>): Promise<void> {
    const builder = Test.createTestingModule({ imports: [AppModule] });
    if (prisma) {
      builder.overrideProvider(PrismaService).useValue(prisma);
    }
    const module = await builder.compile();
    app = module.createNestApplication({ logger: false });
    configureApp(app);
    await app.init();
  }

  afterEach(() => app.close());

  it('answers 200 when the database responds', async () => {
    await startApp({ $queryRaw: (() => Promise.resolve([])) as never });
    const response = await request(app.getHttpServer()).get('/api/health').expect(200);
    expect(healthSchema.parse(response.body)).toEqual({ status: 'ok', database: 'up' });
  });

  // Uses the real client: DATABASE_URL in vitest.config.ts points to a closed port.
  it('answers 503 when the database is unreachable', async () => {
    await startApp();
    const response = await request(app.getHttpServer()).get('/api/health').expect(503);
    expect(healthSchema.parse(response.body)).toEqual({ status: 'error', database: 'down' });
  });
});
