import type { AvatarTone, WorkspaceAccessRole } from '../constants';

export interface WorkspaceSummary {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  memberCount: number;
  accessRole: WorkspaceAccessRole;
  jobTitle: string | null;
  joinedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkspaceMemberSummary {
  userId: string;
  name: string;
  email: string;
  headline: string | null;
  avatarTone: AvatarTone;
  accessRole: WorkspaceAccessRole;
  jobTitle: string | null;
  joinedAt: string;
}

export interface CreateWorkspaceInput {
  name: string;
  description?: string | null;
}

export interface UpdateWorkspaceInput {
  name?: string;
  description?: string | null;
}

export interface UpdateMembershipInput {
  jobTitle?: string | null;
}
