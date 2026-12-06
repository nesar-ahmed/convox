import type { HealthCheckService, TypeOrmHealthIndicator } from '@nestjs/terminus';
import { describe, expect, it, vi } from 'vitest';

import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('checks the API and database health', async () => {
    const result = {
      status: 'ok',
      info: {
        database: {
          status: 'up',
        },
      },
      error: {},
      details: {
        database: {
          status: 'up',
        },
      },
    };

    const health = {
      check: vi.fn(async (indicators: Array<() => Promise<unknown>>) => {
        await Promise.all(indicators.map((indicator) => indicator()));
        return result;
      }),
    };
    const database = {
      pingCheck: vi.fn().mockResolvedValue({
        database: {
          status: 'up',
        },
      }),
    };

    const controller = new HealthController(
      health as unknown as HealthCheckService,
      database as unknown as TypeOrmHealthIndicator,
    );

    await expect(controller.check()).resolves.toEqual(result);
    expect(health.check).toHaveBeenCalledOnce();
    expect(database.pingCheck).toHaveBeenCalledWith('database', {
      timeout: 1_500,
    });
  });
});
