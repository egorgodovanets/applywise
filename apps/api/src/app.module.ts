import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './config/env.js';
import { HealthModule } from './health/health.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      // The one .env file lives in the repository root; scripts run from apps/api.
      envFilePath: '../../.env',
      validate: validateEnv,
    }),
    HealthModule,
  ],
})
export class AppModule {}
