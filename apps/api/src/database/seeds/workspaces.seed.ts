import type { WorkspaceAccessRole } from '@convox/shared';
import type { DataSource } from 'typeorm';

import { WorkspaceMember } from '../../workspaces/entities/workspace-member.entity';
import { Workspace } from '../../workspaces/entities/workspace.entity';
import { User } from '../../users/entities/user.entity';

export const DEMO_WORKSPACE = {
  name: 'Northstar Studio',
  slug: 'northstar-studio',
  description: 'A warm home for good ideas, honest conversation, and the people behind them.',
} as const;

interface DemoMembership {
  email: string;
  accessRole: WorkspaceAccessRole;
  jobTitle: string;
}

export const DEMO_MEMBERSHIPS: DemoMembership[] = [
  { email: 'admin@convox.demo', accessRole: 'admin', jobTitle: 'Administrator' },
  { email: 'maya@convox.demo', accessRole: 'owner', jobTitle: 'Company owner' },
  { email: 'theo@convox.demo', accessRole: 'member', jobTitle: 'Project manager' },
  { email: 'nia@convox.demo', accessRole: 'member', jobTitle: 'Developer' },
  { email: 'sam@convox.demo', accessRole: 'member', jobTitle: 'Designer' },
  { email: 'rae@convox.demo', accessRole: 'member', jobTitle: 'Team member' },
];

export interface SeedWorkspaceResult {
  name: string;
  created: number;
  updated: number;
}

/**
 * Creates the demo workspace and its memberships. Running this more than once
 * is safe: the workspace and memberships are refreshed in place.
 */
export async function seedWorkspace(dataSource: DataSource): Promise<SeedWorkspaceResult> {
  const workspaces = dataSource.getRepository(Workspace);
  const members = dataSource.getRepository(WorkspaceMember);
  const users = dataSource.getRepository(User);

  let workspace = await workspaces.findOne({ where: { slug: DEMO_WORKSPACE.slug } });

  if (workspace) {
    workspace.name = DEMO_WORKSPACE.name;
    workspace.description = DEMO_WORKSPACE.description;
    workspace = await workspaces.save(workspace);
  } else {
    workspace = await workspaces.save(workspaces.create({ ...DEMO_WORKSPACE }));
  }

  let created = 0;
  let updated = 0;

  for (const entry of DEMO_MEMBERSHIPS) {
    const user = await users.findOne({ where: { email: entry.email } });

    if (!user) {
      throw new Error(`Cannot add ${entry.email} to the demo space: the account is missing.`);
    }

    const existing = await members.findOne({
      where: { workspaceId: workspace.id, userId: user.id },
    });

    if (existing) {
      existing.accessRole = entry.accessRole;
      existing.jobTitle = entry.jobTitle;
      await members.save(existing);
      updated += 1;
      continue;
    }

    await members.save(
      members.create({
        workspaceId: workspace.id,
        userId: user.id,
        accessRole: entry.accessRole,
        jobTitle: entry.jobTitle,
      }),
    );
    created += 1;
  }

  return { name: workspace.name, created, updated };
}
