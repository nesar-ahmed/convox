# Web auth, profile, and workspace structure

```text
src/
  app/
    (auth)/
      layout.tsx
      login/page.tsx
      register/page.tsx
    dashboard/
      layout.tsx
      page.tsx
      profile/page.tsx
  features/
    auth/
      api.ts
      auth-provider.tsx
      components/
    profile/
      format.ts
    workspace/
      api.ts
      format.ts
      workspace-provider.tsx
  components/
    dashboard/
    home/
    ui/
```

How it works:

- `AuthProvider` wraps the whole app and checks the signed-in account once on
  load.
- `WorkspaceProvider` loads the person’s spaces after authentication, remembers
  the selected space in browser storage, and exposes the active membership.
- Account profile details stay global: name, bio, location, website, and colour.
- Access role and job title come from the active workspace membership. The profile
  page edits the job title for that space only.
- The dashboard shell waits for authentication and the workspace list before
  rendering protected content, and sends visitors to sign in when needed.
- The session lives in an HTTP-only cookie set by the API, so no access token is
  stored in the browser.
- All visible copy is written for the person using the product, not for
  developers.
