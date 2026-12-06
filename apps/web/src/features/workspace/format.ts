import type { WorkspaceAccessRole } from '@convox/shared';

const labels: Record<WorkspaceAccessRole, string> = {
  owner: 'Owner',
  admin: 'Admin',
  member: 'Member',
  guest: 'Guest',
};

export function accessRoleLabel(role: WorkspaceAccessRole): string {
  return labels[role];
}
