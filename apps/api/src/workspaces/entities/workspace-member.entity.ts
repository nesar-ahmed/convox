import type { WorkspaceAccessRole } from '@convox/shared';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

import { User } from '../../users/entities/user.entity';
import { Workspace } from './workspace.entity';

@Entity({ name: 'workspace_members' })
@Unique(['workspaceId', 'userId'])
@Index(['workspaceId'])
@Index(['userId'])
export class WorkspaceMember {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'workspace_id', type: 'text' })
  workspaceId!: string;

  @ManyToOne(() => Workspace, (workspace) => workspace.members, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'workspace_id' })
  workspace!: Workspace;

  @Column({ name: 'user_id', type: 'text' })
  userId!: string;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column({ name: 'access_role', type: 'text', default: 'member' })
  accessRole!: WorkspaceAccessRole;

  @Column({ name: 'job_title', type: 'text', nullable: true })
  jobTitle!: string | null;

  @CreateDateColumn({ name: 'joined_at', type: 'datetime' })
  joinedAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;
}
