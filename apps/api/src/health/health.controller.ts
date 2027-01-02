import type { Health } from '@applywise/contracts';
import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { HealthService } from './health.service.js';

@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  async check(): Promise<Health> {
    const health = await this.healthService.check();
    if (health.status === 'error') {
      // Same body, but status 503: monitoring looks at the code, not at the JSON.
      throw new ServiceUnavailableException(health);
    }
    return health;
  }
}
