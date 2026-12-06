import type { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { APP_NAME, APP_VERSION } from '@convox/shared';

import type { AppConfig } from './config/configuration';

export function setupSwagger(app: INestApplication, appConfig: AppConfig): void {
  const swaggerConfig = new DocumentBuilder()
    .setTitle(`${APP_NAME} API`)
    .setDescription(
      'The Convox API for accounts, profiles, and the conversations that bring people together.',
    )
    .setVersion(APP_VERSION)
    .addServer(`http://localhost:${appConfig.port}`, 'Local development')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      'access-token',
    )
    .addTag('Health', 'Service and database availability')
    .addTag('Account', 'Create an account, sign in, and sign out')
    .addTag('Profile', 'Read and update the signed-in profile')
    .addTag('Workspaces', 'Spaces, memberships, access roles, and job titles')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup(appConfig.swaggerPath, app, document, {
    customSiteTitle: `${APP_NAME} API Reference`,
    swaggerOptions: {
      persistAuthorization: true,
    },
  });
}
