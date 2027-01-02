import { healthSchema } from '@applywise/contracts';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';

describe('GET /api/health', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    configureApp(app);
    await app.init();
  });

  afterAll(() => app.close());

  it('answers 200 with a body that matches the contract', async () => {
    const response = await request(app.getHttpServer()).get('/api/health').expect(200);
    expect(healthSchema.parse(response.body)).toEqual({ status: 'ok' });
  });

  it('is not served without the /api prefix', async () => {
    await request(app.getHttpServer()).get('/health').expect(404);
  });
});
