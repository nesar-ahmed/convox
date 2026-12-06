# Convox

Convox is a warm, simple home for team conversations, shared ideas, and the
people you work with. This release adds real accounts and personal profiles on
top of the existing monorepo foundation.

> **Status:** workspace foundation (`v0.2.0`). People can create an account, sign
> in, update their profile, join a space, and carry a separate access role and job
> title per space. Channels, direct messages, and real-time messaging are next.

## Stack

| Layer         | Technology                                      |
| ------------- | ----------------------------------------------- |
| Monorepo      | Turborepo + npm workspaces                      |
| Runtime       | Node.js 22 LTS                                  |
| Web           | Next.js 16 (App Router), React 19, Tailwind CSS |
| API           | NestJS 12, TypeScript                           |
| Database      | SQLite via TypeORM and `better-sqlite3`         |
| API docs      | Swagger UI / OpenAPI                            |
| Tests         | Vitest + Supertest                              |
| Lint / format | ESLint 10 + Prettier                            |

## Repository layout

```text
convox/
├── apps/
│   ├── api/                    # NestJS API on :4000
│   │   ├── src/
│   │   │   ├── auth/           # Register, sign in, sign out, sessions
│   │   │   ├── config/         # Validated environment configuration
│   │   │   ├── database/       # TypeORM config, migrations, seeds
│   │   │   ├── health/         # GET /api/health
│   │   │   ├── security/       # Password hashing, tokens, guards, cookies
│   │   │   ├── users/          # Profiles and account settings
│   │   │   └── workspaces/     # Spaces, memberships, roles, and checks
│   │   └── test/               # API integration tests
│   └── web/                    # Next.js app on :3000
│       └── src/
│           ├── app/            # Home, sign in, register, and dashboard
│           ├── components/     # Home, dashboard, and UI components
│           ├── features/       # Auth, profile, and workspace boundaries
│           └── lib/            # Environment and utilities
├── packages/
│   ├── shared/                 # Shared types and constants
│   └── typescript-config/      # Shared strict TypeScript configs
├── turbo.json                  # Turborepo task pipeline
└── package.json                # Workspace root scripts
```

## Requirements

- Node.js **22** (`>=22.12.0 <23`; `.nvmrc` pins `22.23.5`)
- npm 10+ (`packageManager` records npm `11.21.3`)
- SQLite is embedded; no database server is required.

```bash
nvm use
node --version # v22.x
```

## Quick start

```bash
# 1. Install workspace dependencies
npm install

# 2. Create local environment files
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# 3. Optional: add friendly demo accounts
npm run db:seed

# 4. Run web and API together
npm run dev
```

Open:

- Web: <http://localhost:3000>
- API health: <http://localhost:4000/api/health>
- Swagger UI: <http://localhost:4000/docs>

The SQLite file is created automatically at `apps/api/convox.sqlite` on first
API start. It is ignored by git.

### Demo accounts

`npm run db:seed` adds a demo space called **Northstar Studio**, its people, and
their workspace memberships. The script is safe to run more than once: accounts
keep their password while profiles and memberships are refreshed.

| Name        | Email               | Password          | Access role | Job title       |
| ----------- | ------------------- | ----------------- | ----------- | --------------- |
| Avery Stone | `admin@convox.demo` | `convox-demo-123` | Admin       | Administrator   |
| Maya Kim    | `maya@convox.demo`  | `convox-demo-123` | Owner       | Company owner   |
| Theo Hart   | `theo@convox.demo`  | `convox-demo-123` | Member      | Project manager |
| Nia Brooks  | `nia@convox.demo`   | `convox-demo-123` | Member      | Developer       |
| Sam Lee     | `sam@convox.demo`   | `convox-demo-123` | Member      | Designer        |
| Rae Patel   | `rae@convox.demo`   | `convox-demo-123` | Member      | Team member     |

## Environment configuration

Both applications read their local `.env` file. Committed examples live in
`.env.example`; real environment files are gitignored.

### API (`apps/api`)

| Variable                 | Default                 | Description                         |
| ------------------------ | ----------------------- | ----------------------------------- |
| `NODE_ENV`               | `development`           | `development`, `test`, `production` |
| `APP_NAME`               | `Convox API`            | Swagger/application name            |
| `PORT`                   | `4000`                  | API port                            |
| `API_PREFIX`             | `api`                   | Global route prefix                 |
| `CORS_ORIGIN`            | `http://localhost:3000` | Comma-separated allowed origins     |
| `DATABASE_PATH`          | `./convox.sqlite`       | SQLite path relative to `apps/api`  |
| `DATABASE_SYNCHRONIZE`   | `true`                  | Auto-sync schema in development     |
| `DATABASE_LOGGING`       | `false`                 | TypeORM query logging               |
| `SWAGGER_ENABLED`        | `true`                  | Enable Swagger UI                   |
| `SWAGGER_PATH`           | `docs`                  | Swagger UI path                     |
| `AUTH_SECRET`            | local development value | Secret used to sign sessions        |
| `AUTH_TOKEN_TTL_SECONDS` | `604800`                | How long a session lasts            |
| `AUTH_COOKIE_NAME`       | `convox_session`        | Name of the browser session cookie  |

Environment values are validated at API startup with `class-validator`. Invalid
configuration fails fast with a readable error.

### Web (`apps/web`)

| Variable              | Default                 | Description     |
| --------------------- | ----------------------- | --------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | Public API base |

Next.js loads the web `.env` file automatically.

## Commands

Run from the repository root:

| Command                | Description                                          |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Start web (`:3000`), API (`:4000`), and shared watch |
| `npm run build`        | Build all applications and packages                  |
| `npm run lint`         | Lint every workspace                                 |
| `npm run typecheck`    | Type-check every workspace                           |
| `npm run test`         | Run API unit and integration tests                   |
| `npm run format`       | Format the repository with Prettier                  |
| `npm run format:check` | Verify formatting without writing                    |
| `npm run clean`        | Remove build output and `node_modules`               |

Database commands:

```bash
npm run db:generate -- src/database/migrations/AddUsers
npm run db:migrate
npm run db:revert
npm run db:seed
```

## API

Account endpoints:

| Method  | Path                     | Description                           |
| ------- | ------------------------ | ------------------------------------- |
| `POST`  | `/api/auth/register`     | Create an account and start a session |
| `POST`  | `/api/auth/login`        | Sign in with an email and password    |
| `POST`  | `/api/auth/logout`       | Clear the browser session             |
| `GET`   | `/api/auth/me`           | Read the signed-in profile            |
| `PATCH` | `/api/users/me`          | Update the signed-in profile          |
| `PATCH` | `/api/users/me/password` | Change the signed-in password         |

Workspace endpoints:

| Method  | Path                             | Description                                |
| ------- | -------------------------------- | ------------------------------------------ |
| `GET`   | `/api/workspaces`                | List the spaces this person belongs to     |
| `POST`  | `/api/workspaces`                | Create a space with the person as owner    |
| `GET`   | `/api/workspaces/:id`            | Read one space and the person’s membership |
| `PATCH` | `/api/workspaces/:id`            | Update a space as owner or admin           |
| `GET`   | `/api/workspaces/:id/members`    | List the people in a space                 |
| `PATCH` | `/api/workspaces/:id/members/me` | Update this person’s job title in a space  |

Health and documentation:

- `GET /api/health` — checks the API and SQLite connection.
- `GET /docs` — Swagger UI (OpenAPI JSON at `/docs-json`).

Sessions are delivered as signed, HTTP-only browser cookies. Protected routes
also accept a Bearer token so Swagger UI stays usable. The health response is
shared as a TypeScript contract in `@convox/shared`.

```json
{
  "status": "ok",
  "info": { "database": { "status": "up" } },
  "error": {},
  "details": { "database": { "status": "up" } }
}
```

## Database

- TypeORM is configured through `apps/api/src/database/database.module.ts`.
- The CLI data source lives in `apps/api/src/database/data-source.ts`.
- SQLite lives at `apps/api/convox.sqlite`.
- Migrations go in `apps/api/src/database/migrations`.
- Seed scripts live in `apps/api/src/database/seeds`.

Development defaults to `DATABASE_SYNCHRONIZE=true`. Use migrations and set
`DATABASE_SYNCHRONIZE=false` for production or any shared environment.

## Accounts and profiles

The account flow is implemented end to end:

- Passwords are salted and hashed with a deliberately slow key function.
- Signed sessions are stored in HTTP-only, same-site cookies.
- The API also accepts a Bearer token for interactive API documentation.
- The web app includes a public home page, sign-in and registration pages, and a
  protected dashboard with an editable profile.
- Profile updates include name, headline, bio, location, website, and avatar
  colour. Password changes require the current password.
- Spaces own permissions. A membership carries an access role (`owner`, `admin`,
  `member`, `guest`) and a free-text job title such as developer or designer.
  A person can hold different roles in different spaces.
- New accounts get a personal space and can create more. The dashboard includes a
  space switcher and reads the active membership from each space.
- Every workspace read is checked against membership, so one person cannot open
  another person’s private space.

See:

- `apps/api/src/auth/README.md`
- `apps/api/src/workspaces/workspaces.service.ts`
- `apps/web/src/features/auth/README.md`
- `apps/web/src/features/workspace/workspace-provider.tsx`

## Testing

API tests use Vitest with SWC for NestJS decorator metadata and Supertest for
HTTP integration testing.

- Unit tests cover password hashing, signed sessions, auth service rules,
  profile behaviour, and workspace membership permissions.
- Integration tests exercise register → personal space → profile update →
  job title → password change → sign out → sign in, plus duplicate emails, wrong
  passwords, and tenant isolation between two people’s spaces.

```bash
npm run test
npm run test:watch -w @convox/api
```

Integration tests use an in-memory SQLite database, so they do not touch local
data.

## Roadmap

1. ~~Accounts and profiles: registration, sessions, guards, editable profiles.~~
2. ~~Workspace foundation: spaces, memberships, access roles, job titles, and
   tenant checks.~~ Invitations and member management come next.
3. Channels, direct messages, and message persistence.
4. Real-time transport with WebSockets and presence.
5. Search, notifications, attachments, and moderation.

## License

[MIT](LICENSE) © 2026 Nesar Ahmed
