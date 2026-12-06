# Migrations

Generate migrations from `apps/api` after changing an entity:

```bash
npm run migration:generate -- src/database/migrations/DescriptiveName
```

Run or revert migrations:

```bash
npm run migration:run
npm run migration:revert
```

The TypeORM CLI uses `src/database/data-source.ts` and the same `.env` loading
convention as the Nest application.
