import 'reflect-metadata';

import { join } from 'node:path';

import { config as loadEnv } from 'dotenv';
import { DataSource } from 'typeorm';

// Load application environment variables. Process environment variables always
// take precedence over values defined in .env.
loadEnv({ path: '.env', override: false, quiet: true });

/**
 * Data source used by the TypeORM CLI for migrations. The Nest application
 * creates its own connection through DatabaseModule.
 */
export default new DataSource({
  type: 'better-sqlite3',
  database: process.env.DATABASE_PATH ?? './convox.sqlite',
  entities: [join(__dirname, '..', '**', '*.entity{.ts,.js}')],
  migrations: [join(__dirname, 'migrations', '*{.ts,.js}')],
  synchronize: false,
  logging: process.env.DATABASE_LOGGING === 'true',
});
