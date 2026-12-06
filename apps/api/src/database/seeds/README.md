# Database seeds

Demo accounts and a shared workspace are available for local development and for
trying the dashboard without creating everything first.

```bash
# From the repository root
npm run db:seed

# Or directly in apps/api
npm run seed
```

## Demo space

**Northstar Studio** — a warm home for good ideas, honest conversation, and the
people behind them.

## Demo people

| Name        | Email               | Password          | Access role | Job title       |
| ----------- | ------------------- | ----------------- | ----------- | --------------- |
| Avery Stone | `admin@convox.demo` | `convox-demo-123` | Admin       | Administrator   |
| Maya Kim    | `maya@convox.demo`  | `convox-demo-123` | Owner       | Company owner   |
| Theo Hart   | `theo@convox.demo`  | `convox-demo-123` | Member      | Project manager |
| Nia Brooks  | `nia@convox.demo`   | `convox-demo-123` | Member      | Developer       |
| Sam Lee     | `sam@convox.demo`   | `convox-demo-123` | Member      | Designer        |
| Rae Patel   | `rae@convox.demo`   | `convox-demo-123` | Member      | Team member     |

Access roles control permissions. Job titles are profile information and are kept
separate, so the same person can be an owner in one space and a member in another.

The script is idempotent. Existing accounts keep their password, while profiles,
the workspace, and memberships are refreshed. New accounts are created with the
shared demo password.

Files:

```text
src/database/seeds/
  run-seed.ts        # Opens the application context and runs the seeds
  users.seed.ts      # Idempotent demo people
  workspaces.seed.ts # Demo workspace and memberships
```
