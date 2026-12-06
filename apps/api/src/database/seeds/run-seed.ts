import 'reflect-metadata';

import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';

import { AppModule } from '../../app.module';
import { DEMO_ACCOUNTS, DEMO_PASSWORD, seedUsers } from './users.seed';
import { seedWorkspace } from './workspaces.seed';

async function run(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });

  try {
    const dataSource = app.get(DataSource);
    const users = await seedUsers(dataSource);
    const workspace = await seedWorkspace(dataSource);

    if (users.created.length > 0) {
      console.log(`Created ${users.created.length} demo account(s):`);
      for (const email of users.created) {
        console.log(`  • ${email}`);
      }
    }

    if (users.updated.length > 0) {
      console.log(`Refreshed ${users.updated.length} demo account(s):`);
      for (const email of users.updated) {
        console.log(`  • ${email}`);
      }
    }

    console.log(
      `\nSpace: ${workspace.name} · ${workspace.created} new member(s), ${workspace.updated} refreshed`,
    );
    console.log(`Password for all demo accounts: ${DEMO_PASSWORD}`);
    console.log(`\nPeople included: ${DEMO_ACCOUNTS.map((account) => account.name).join(', ')}`);
  } finally {
    await app.close();
  }
}

run().catch((error: unknown) => {
  console.error('Unable to add demo accounts.');
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
