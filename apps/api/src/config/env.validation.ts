import { SESSION_COOKIE_NAME } from '@convox/shared';
import { plainToInstance, Transform, Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  Min,
  validateSync,
} from 'class-validator';

export enum Environment {
  Development = 'development',
  Test = 'test',
  Production = 'production',
}

const parseBoolean = (value: unknown, fallback: boolean): boolean => {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'string') {
    return value.toLowerCase() === 'true';
  }

  return fallback;
};

class EnvironmentVariables {
  @IsEnum(Environment)
  NODE_ENV: Environment = Environment.Development;

  @IsString()
  @IsNotEmpty()
  APP_NAME = 'Convox API';

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(65_535)
  PORT = 4000;

  @IsString()
  @IsNotEmpty()
  API_PREFIX = 'api';

  @IsString()
  @IsNotEmpty()
  CORS_ORIGIN = 'http://localhost:3000';

  @IsString()
  @IsNotEmpty()
  DATABASE_PATH = './convox.sqlite';

  @Transform(({ value }) => parseBoolean(value, true))
  @IsBoolean()
  DATABASE_SYNCHRONIZE = true;

  @Transform(({ value }) => parseBoolean(value, false))
  @IsBoolean()
  DATABASE_LOGGING = false;

  @Transform(({ value }) => parseBoolean(value, true))
  @IsBoolean()
  SWAGGER_ENABLED = true;

  @IsString()
  @IsNotEmpty()
  SWAGGER_PATH = 'docs';

  @IsString()
  @IsNotEmpty()
  AUTH_SECRET = 'convox-local-development-secret-change-me';

  @Type(() => Number)
  @IsInt()
  @Min(300)
  @Max(31_536_000)
  AUTH_TOKEN_TTL_SECONDS = 604_800;

  @IsString()
  @IsNotEmpty()
  AUTH_COOKIE_NAME = SESSION_COOKIE_NAME;
}

export function validateEnvironment(config: Record<string, unknown>): EnvironmentVariables {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: false,
    exposeDefaultValues: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    const details = errors
      .map((error) => Object.values(error.constraints ?? {}).join(', '))
      .flat()
      .join('\n');

    throw new Error(`Invalid environment configuration:\n${details}`);
  }

  return validatedConfig;
}
