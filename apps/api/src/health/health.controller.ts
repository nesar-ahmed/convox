import { Controller, Get } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiServiceUnavailableResponse,
  ApiTags,
} from '@nestjs/swagger';
import { HealthCheck, HealthCheckService, TypeOrmHealthIndicator } from '@nestjs/terminus';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly database: TypeOrmHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  @ApiOperation({
    summary: 'Check API health',
    description: 'Verifies that the API process is running and SQLite is reachable.',
  })
  @ApiOkResponse({
    description: 'The API and database are healthy.',
    schema: {
      example: {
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
      },
    },
  })
  @ApiServiceUnavailableResponse({
    description: 'One or more health indicators are unavailable.',
  })
  check() {
    return this.health.check([() => this.database.pingCheck('database', { timeout: 1_500 })]);
  }
}
