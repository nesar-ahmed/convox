# Auth module

This module now implements the account flow end to end.

```text
src/auth/
  auth.controller.ts     # register, login, logout, me
  auth.service.ts        # account creation and sign-in checks
  auth.module.ts
  dto/
    login.dto.ts
    register.dto.ts
```

Related building blocks:

- `src/security/` — password hashing, signed sessions, the auth guard, the
  current-user decorator, and the HTTP-only session cookie.
- `src/users/` — the user entity, profile service, profile endpoints, and
  password changes.
- `src/workspaces/` — spaces, memberships, access roles, job titles, and
  membership checks. New accounts receive a personal space.

Endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `PATCH /api/users/me`
- `PATCH /api/users/me/password`

Passwords are salted and hashed with `scrypt`. Sessions are signed with
`AUTH_SECRET`, delivered in an HTTP-only cookie, and also accepted as Bearer
tokens for Swagger UI. The frontend counterpart lives in
`apps/web/src/features/auth`.
