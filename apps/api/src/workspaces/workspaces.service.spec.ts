import { ForbiddenException, NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { WorkspaceMember } from './entities/workspace-member.entity';
import { Workspace } from './entities/workspace.entity';
import { WorkspacesService } from './workspaces.service';
import { User } from '../users/entities/user.entity';

const workspace: Workspace = {
  id: 'workspace-1',
  name: 'Northstar Studio',
  slug: 'northstar-studio',
  description: null,
  members: [],
  createdAt: new Date('2026-01-01T00:00:00.000Z'),
  updatedAt: new Date('2026-01-01T00:00:00.000Z'),
};

const user: User = {
  id: 'user-1',
  name: 'Maya Kim',
  email: 'maya@example.com',
  passwordHash: 'hash',
  headline: 'Company owner',
  bio: null,
  location: null,
  website: null,
  avatarTone: 'lilac',
  joinedAt: new Date('2026-01-01T00:00:00.000Z'),
  updatedAt: new Date('2026-01-01T00:00:00.000Z'),
};

function makeMembership(overrides: Partial<WorkspaceMember> = {}): WorkspaceMember {
  return {
    id: 'membership-1',
    workspaceId: workspace.id,
    workspace,
    userId: user.id,
    user,
    accessRole: 'owner',
    jobTitle: 'Company owner',
    joinedAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-01-01T00:00:00.000Z'),
    ...overrides,
  };
}

describe('WorkspacesService', () => {
  let workspaceFindOne: ReturnType<typeof vi.fn>;
  let workspaceFind: ReturnType<typeof vi.fn>;
  let workspaceCount: ReturnType<typeof vi.fn>;
  let workspaceSave: ReturnType<typeof vi.fn>;
  let memberFindOne: ReturnType<typeof vi.fn>;
  let memberFind: ReturnType<typeof vi.fn>;
  let memberCount: ReturnType<typeof vi.fn>;
  let memberSave: ReturnType<typeof vi.fn>;
  let userFindOne: ReturnType<typeof vi.fn>;
  let service: WorkspacesService;

  beforeEach(() => {
    workspaceFindOne = vi.fn();
    workspaceFind = vi.fn();
    workspaceCount = vi.fn();
    workspaceSave = vi.fn(async (value: Workspace) => value);
    memberFindOne = vi.fn();
    memberFind = vi.fn();
    memberCount = vi.fn();
    memberSave = vi.fn(async (value: WorkspaceMember) => value);
    userFindOne = vi.fn();

    const workspaces = {
      findOne: workspaceFindOne,
      find: workspaceFind,
      count: workspaceCount,
      save: workspaceSave,
      create: vi.fn((value: Partial<Workspace>) => ({ ...workspace, ...value })),
    } as unknown as Repository<Workspace>;

    const members = {
      findOne: memberFindOne,
      find: memberFind,
      count: memberCount,
      save: memberSave,
      create: vi.fn((value: Partial<WorkspaceMember>) => makeMembership(value)),
    } as unknown as Repository<WorkspaceMember>;

    const users = {
      findOne: userFindOne,
    } as unknown as Repository<User>;

    service = new WorkspacesService(workspaces, members, users);
  });

  it('lists the spaces a person belongs to with their roles', async () => {
    const secondWorkspace = { ...workspace, id: 'workspace-2', name: 'Field Notes' };
    memberFind.mockResolvedValue([
      makeMembership({ workspace, accessRole: 'owner' }),
      makeMembership({
        id: 'membership-2',
        workspaceId: secondWorkspace.id,
        workspace: secondWorkspace,
        accessRole: 'member',
        jobTitle: 'Developer',
      }),
    ]);
    memberCount.mockResolvedValue(6);

    const result = await service.listForUser(user.id);

    expect(result).toHaveLength(2);
    expect(result[0]).toMatchObject({
      name: 'Field Notes',
      accessRole: 'member',
      jobTitle: 'Developer',
      memberCount: 6,
    });
    expect(result[1]).toMatchObject({ name: 'Northstar Studio', accessRole: 'owner' });
  });

  it('creates a space with the person as owner', async () => {
    userFindOne.mockResolvedValue(user);
    workspaceCount.mockResolvedValue(0);
    workspaceSave.mockImplementation(async (value: Workspace) => ({
      ...value,
      id: 'new-workspace',
      createdAt: workspace.createdAt,
      updatedAt: workspace.updatedAt,
    }));
    memberSave.mockImplementation(async (value: WorkspaceMember) => ({
      ...value,
      id: 'new-membership',
      joinedAt: makeMembership().joinedAt,
      updatedAt: makeMembership().updatedAt,
    }));

    const result = await service.createForUser(user.id, { name: 'A New Space' });

    expect(result).toMatchObject({
      name: 'A New Space',
      slug: 'a-new-space',
      accessRole: 'owner',
      memberCount: 1,
    });
    expect(workspaceSave).toHaveBeenCalledOnce();
    expect(memberSave).toHaveBeenCalledOnce();
  });

  it('updates a person’s own job title', async () => {
    const membership = makeMembership({ accessRole: 'member', jobTitle: null });
    memberFindOne.mockResolvedValue(membership);
    memberCount.mockResolvedValue(6);

    const result = await service.updateOwnMembership(workspace.id, user.id, {
      jobTitle: 'Product designer',
    });

    expect(result.jobTitle).toBe('Product designer');
    expect(memberSave).toHaveBeenCalledWith(membership);
  });

  it('hides a space from people who are not members', async () => {
    memberFindOne.mockResolvedValue(null);

    await expect(service.getForUser(workspace.id, 'stranger')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });

  it('only lets owners and admins change a space', async () => {
    memberFindOne.mockResolvedValue(makeMembership({ accessRole: 'member' }));

    await expect(
      service.updateForUser(workspace.id, user.id, { name: 'Renamed' }),
    ).rejects.toBeInstanceOf(ForbiddenException);
  });
});
