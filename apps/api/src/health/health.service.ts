import type { Health } from '@applywise/contracts';
import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(private readonly prisma: PrismaService) {}

  async check(): Promise<Health> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return { status: 'ok', database: 'up' };
    } catch (error) {
      // The cause goes to the log only: the endpoint is public.
      this.logger.error('Database check failed', error);
      return { status: 'error', database: 'down' };
    }
  }
}
