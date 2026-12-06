# Workspaces module

This module provides the Slack-style tenancy foundation without building channels
or messages yet.

```text
src/workspaces/
  entities/
    workspace.entity.ts
    workspace-member.entity.ts
  dto/
    workspace.dto.ts
    update-membership.dto.ts
  workspaces.controller.ts
  workspaces.service.ts
  workspaces.module.ts
```

Core ideas:

- A `Workspace` is a company, team, or community.
- A `WorkspaceMember` connects one account to one workspace.
- Access role belongs to the membership: `owner`, `admin`, `member`, `guest`.
- Job title belongs to the membership too, but it is display information only.
- Every workspace route checks membership before returning data.
- Only owners and admins can update the workspace itself.
- A new account receives a personal space and becomes its owner.

Endpoints:

- `GET /api/workspaces`
- `POST /api/workspaces`
- `GET /api/workspaces/:id`
- `PATCH /api/workspaces/:id`
- `GET /api/workspaces/:id/members`
- `PATCH /api/workspaces/:id/members/me`

Invitations, member administration, channels, and conversations are deliberately
left for the next increments.
