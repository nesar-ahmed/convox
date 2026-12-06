import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { WorkspaceMemberSummary, WorkspaceSummary } from '@convox/shared';
import { Repository } from 'typeorm';

import type { CreateWorkspaceDto, UpdateWorkspaceDto } from './dto/workspace.dto';
import type { UpdateMembershipDto } from './dto/update-membership.dto';
import { WorkspaceMember } from './entities/workspace-member.entity';
import { Workspace } from './entities/workspace.entity';
import { User } from '../users/entities/user.entity';

const ACCESS_PRIORITY = {
  owner: 0,
  admin: 1,
  member: 2,
  guest: 3,
} as const;

function slugify(value: string): string {
  const slug = value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

  return slug || 'space';
}

function firstName(name: string): string {
  return name.trim().split(/\s+/)[0] || 'My';
}

@Injectable()
export class WorkspacesService {
  constructor(
    @InjectRepository(Workspace)
    private readonly workspaces: Repository<Workspace>,
    @InjectRepository(WorkspaceMember)
    private readonly members: Repository<WorkspaceMember>,
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async listForUser(userId: string): Promise<WorkspaceSummary[]> {
    const memberships = await this.members.find({
      where: { userId },
      relations: { workspace: true },
      order: { joinedAt: 'ASC' },
    });

    const summaries = await Promise.all(
      memberships.map(async (membership) =>
        this.toSummary(membership, await this.memberCount(membership.workspaceId)),
      ),
    );

    return summaries.sort((left, right) => left.name.localeCompare(right.name));
  }

  async getForUser(workspaceId: string, userId: string): Promise<WorkspaceSummary> {
    const membership = await this.requireMembership(workspaceId, userId);

    return this.toSummary(membership, await this.memberCount(workspaceId));
  }

  async createForUser(userId: string, input: CreateWorkspaceDto): Promise<WorkspaceSummary> {
    const user = await this.users.findOne({ where: { id: userId } });

    if (!user) {
      throw new NotFoundException('Your account could not be found.');
    }

    return this.createWorkspaceRecord(user.id, input.name, input.description ?? null);
  }

  async createDefaultForUser(user: Pick<User, 'id' | 'name'>): Promise<WorkspaceSummary> {
    return this.createWorkspaceRecord(user.id, `${firstName(user.name)}'s space`, null);
  }

  async updateForUser(
    workspaceId: string,
    userId: string,
    input: UpdateWorkspaceDto,
  ): Promise<WorkspaceSummary> {
    const membership = await this.requireMembership(workspaceId, userId);
    this.assertCanManage(membership);

    if (input.name !== undefined) {
      membership.workspace.name = input.name;
    }

    if (input.description !== undefined) {
      membership.workspace.description = input.description;
    }

    await this.workspaces.save(membership.workspace);

    return this.toSummary(membership, await this.memberCount(workspaceId));
  }

  async listMembersForUser(workspaceId: string, userId: string): Promise<WorkspaceMemberSummary[]> {
    await this.requireMembership(workspaceId, userId);

    const members = await this.members.find({
      where: { workspaceId },
      relations: { user: true },
      order: { joinedAt: 'ASC' },
    });

    return members
      .map((member) => this.toMemberSummary(member))
      .sort((left, right) => {
        const roleDifference = ACCESS_PRIORITY[left.accessRole] - ACCESS_PRIORITY[right.accessRole];

        return roleDifference !== 0 ? roleDifference : left.name.localeCompare(right.name);
      });
  }

  async updateOwnMembership(
    workspaceId: string,
    userId: string,
    input: UpdateMembershipDto,
  ): Promise<WorkspaceSummary> {
    const membership = await this.requireMembership(workspaceId, userId);

    if (input.jobTitle !== undefined) {
      membership.jobTitle = input.jobTitle;
    }

    await this.members.save(membership);

    return this.toSummary(membership, await this.memberCount(workspaceId));
  }

  private async createWorkspaceRecord(
    userId: string,
    name: string,
    description: string | null,
  ): Promise<WorkspaceSummary> {
    const cleanName = name.trim();
    const workspace = await this.workspaces.save(
      this.workspaces.create({
        name: cleanName,
        slug: await this.uniqueSlug(cleanName),
        description,
      }),
    );

    const membership = await this.members.save(
      this.members.create({
        workspaceId: workspace.id,
        userId,
        accessRole: 'owner',
        jobTitle: null,
      }),
    );

    membership.workspace = workspace;

    return this.toSummary(membership, 1);
  }

  private async uniqueSlug(name: string): Promise<string> {
    const base = slugify(name);
    let candidate = base;
    let suffix = 2;

    while ((await this.workspaces.count({ where: { slug: candidate } })) > 0) {
      candidate = `${base}-${suffix}`;
      suffix += 1;
    }

    return candidate;
  }

  private async requireMembership(workspaceId: string, userId: string): Promise<WorkspaceMember> {
    const membership = await this.members.findOne({
      where: { workspaceId, userId },
      relations: { workspace: true },
    });

    if (!membership) {
      throw new NotFoundException('That space could not be found.');
    }

    return membership;
  }

  private assertCanManage(membership: WorkspaceMember): void {
    if (membership.accessRole !== 'owner' && membership.accessRole !== 'admin') {
      throw new ForbiddenException('You need admin access to change this space.');
    }
  }

  private async memberCount(workspaceId: string): Promise<number> {
    return this.members.count({ where: { workspaceId } });
  }

  private toSummary(membership: WorkspaceMember, memberCount: number): WorkspaceSummary {
    const workspace = membership.workspace;

    return {
      id: workspace.id,
      name: workspace.name,
      slug: workspace.slug,
      description: workspace.description,
      memberCount,
      accessRole: membership.accessRole,
      jobTitle: membership.jobTitle,
      joinedAt: membership.joinedAt.toISOString(),
      createdAt: workspace.createdAt.toISOString(),
      updatedAt: workspace.updatedAt.toISOString(),
    };
  }

  private toMemberSummary(membership: WorkspaceMember): WorkspaceMemberSummary {
    return {
      userId: membership.userId,
      name: membership.user.name,
      email: membership.user.email,
      headline: membership.user.headline,
      avatarTone: membership.user.avatarTone,
      accessRole: membership.accessRole,
      jobTitle: membership.jobTitle,
      joinedAt: membership.joinedAt.toISOString(),
    };
  }
}
