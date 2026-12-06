import {
  API_ROUTES,
  type CreateWorkspaceInput,
  type UpdateMembershipInput,
  type UpdateWorkspaceInput,
  type WorkspaceMemberSummary,
  type WorkspaceSummary,
} from '@convox/shared';

import { apiRequest } from '@/lib/api-client';

function workspacePath(workspaceId: string, suffix = ''): string {
  return `${API_ROUTES.workspaces}/${workspaceId}${suffix}`;
}

export function listWorkspaces(): Promise<WorkspaceSummary[]> {
  return apiRequest<WorkspaceSummary[]>(API_ROUTES.workspaces);
}

export function createWorkspace(input: CreateWorkspaceInput): Promise<WorkspaceSummary> {
  return apiRequest<WorkspaceSummary>(API_ROUTES.workspaces, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function getWorkspace(workspaceId: string): Promise<WorkspaceSummary> {
  return apiRequest<WorkspaceSummary>(workspacePath(workspaceId));
}

export function updateWorkspace(
  workspaceId: string,
  input: UpdateWorkspaceInput,
): Promise<WorkspaceSummary> {
  return apiRequest<WorkspaceSummary>(workspacePath(workspaceId), {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export function listWorkspaceMembers(workspaceId: string): Promise<WorkspaceMemberSummary[]> {
  return apiRequest<WorkspaceMemberSummary[]>(workspacePath(workspaceId, '/members'));
}

export function updateOwnMembership(
  workspaceId: string,
  input: UpdateMembershipInput,
): Promise<WorkspaceSummary> {
  return apiRequest<WorkspaceSummary>(workspacePath(workspaceId, '/members/me'), {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}
