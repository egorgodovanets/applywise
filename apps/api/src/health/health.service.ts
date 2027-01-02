import type { Health } from '@applywise/contracts';
import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  check(): Health {
    return { status: 'ok' };
  }
}
