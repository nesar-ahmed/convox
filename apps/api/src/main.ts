import 'reflect-metadata';

import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { configureApp } from './bootstrap';
import type { AppConfig } from './config/configuration';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  configureApp(app);
  app.enableShutdownHooks();

  const configService = app.get(ConfigService);
  const appConfig = configService.getOrThrow<AppConfig>('app');

  await app.listen(appConfig.port);

  const logger = new Logger('Bootstrap');
  logger.log(`API listening on http://localhost:${appConfig.port}/${appConfig.apiPrefix}`);
  logger.log(
    `Health check available at http://localhost:${appConfig.port}/${appConfig.apiPrefix}/health`,
  );

  if (appConfig.swaggerEnabled) {
    logger.log(
      `Swagger UI available at http://localhost:${appConfig.port}/${appConfig.swaggerPath}`,
    );
  }
}

bootstrap().catch((error: unknown) => {
  const logger = new Logger('Bootstrap');
  logger.error('Unable to start the API.', error instanceof Error ? error.stack : String(error));
  process.exitCode = 1;
});
