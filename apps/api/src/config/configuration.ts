import { SESSION_COOKIE_NAME } from '@convox/shared';

import type { Environment } from './env.validation';

export interface AppConfig {
  name: string;
  environment: Environment;
  port: number;
  apiPrefix: string;
  corsOrigins: string[];
  swaggerEnabled: boolean;
  swaggerPath: string;
}

export interface DatabaseConfig {
  path: string;
  synchronize: boolean;
  logging: boolean;
}

export interface AuthConfig {
  secret: string;
  tokenTtlSeconds: number;
  cookieName: string;
}

export interface Configuration {
  app: AppConfig;
  database: DatabaseConfig;
  auth: AuthConfig;
}

const toBoolean = (value: string | undefined, fallback: boolean): boolean => {
  if (value === undefined) {
    return fallback;
  }

  return value.toLowerCase() === 'true';
};

export const configuration = (): Configuration => ({
  app: {
    name: process.env.APP_NAME ?? 'Convox API',
    environment: (process.env.NODE_ENV ?? 'development') as Environment,
    port: Number(process.env.PORT ?? 4000),
    apiPrefix: process.env.API_PREFIX ?? 'api',
    corsOrigins: (process.env.CORS_ORIGIN ?? 'http://localhost:3000')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
    swaggerEnabled: toBoolean(process.env.SWAGGER_ENABLED, true),
    swaggerPath: process.env.SWAGGER_PATH ?? 'docs',
  },
  database: {
    path: process.env.DATABASE_PATH ?? './convox.sqlite',
    synchronize: toBoolean(process.env.DATABASE_SYNCHRONIZE, true),
    logging: toBoolean(process.env.DATABASE_LOGGING, false),
  },
  auth: {
    secret: process.env.AUTH_SECRET ?? 'convox-local-development-secret-change-me',
    tokenTtlSeconds: Number(process.env.AUTH_TOKEN_TTL_SECONDS ?? 604_800),
    cookieName: process.env.AUTH_COOKIE_NAME ?? SESSION_COOKIE_NAME,
  },
});
