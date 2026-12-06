import { ValidationPipe, type INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { AppConfig } from './config/configuration';
import { setupSwagger } from './swagger';

/**
 * Central application configuration used by both the server bootstrap and
 * integration tests. Keeping this outside main.ts makes the setup testable.
 */
export function configureApp(app: INestApplication): void {
  const configService = app.get(ConfigService);
  const appConfig = configService.getOrThrow<AppConfig>('app');

  app.setGlobalPrefix(appConfig.apiPrefix);

  app.enableCors({
    origin: appConfig.corsOrigins,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  if (appConfig.swaggerEnabled) {
    setupSwagger(app, appConfig);
  }
}
