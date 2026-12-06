import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { WorkspaceMemberSummary, WorkspaceSummary } from '@convox/shared';

import { UpdateMembershipDto } from './dto/update-membership.dto';
import { CreateWorkspaceDto, UpdateWorkspaceDto } from './dto/workspace.dto';
import { WorkspacesService } from './workspaces.service';
import { CurrentUser } from '../security/current-user.decorator';
import { JwtAuthGuard } from '../security/jwt-auth.guard';
import type { SessionTokenPayload } from '../security/token.service';

@ApiTags('Workspaces')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({ description: 'The visitor is not signed in.' })
@UseGuards(JwtAuthGuard)
@Controller('workspaces')
export class WorkspacesController {
  constructor(private readonly workspaces: WorkspacesService) {}

  @Get()
  @ApiOperation({ summary: 'List the spaces this person belongs to' })
  @ApiOkResponse({ description: 'The signed-in person’s spaces.' })
  list(@CurrentUser() current: SessionTokenPayload): Promise<WorkspaceSummary[]> {
    return this.workspaces.listForUser(current.sub);
  }

  @Post()
  @ApiOperation({ summary: 'Create a space' })
  @ApiCreatedResponse({ description: 'The space was created with the person as owner.' })
  create(
    @CurrentUser() current: SessionTokenPayload,
    @Body() input: CreateWorkspaceDto,
  ): Promise<WorkspaceSummary> {
    return this.workspaces.createForUser(current.sub, input);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Read a space' })
  @ApiOkResponse({ description: 'The space and this person’s membership.' })
  get(
    @CurrentUser() current: SessionTokenPayload,
    @Param('id') workspaceId: string,
  ): Promise<WorkspaceSummary> {
    return this.workspaces.getForUser(workspaceId, current.sub);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a space name or description' })
  @ApiForbiddenResponse({ description: 'The person is not an owner or admin.' })
  update(
    @CurrentUser() current: SessionTokenPayload,
    @Param('id') workspaceId: string,
    @Body() input: UpdateWorkspaceDto,
  ): Promise<WorkspaceSummary> {
    return this.workspaces.updateForUser(workspaceId, current.sub, input);
  }

  @Get(':id/members')
  @ApiOperation({ summary: 'List the people in a space' })
  @ApiOkResponse({ description: 'The people in the space.' })
  members(
    @CurrentUser() current: SessionTokenPayload,
    @Param('id') workspaceId: string,
  ): Promise<WorkspaceMemberSummary[]> {
    return this.workspaces.listMembersForUser(workspaceId, current.sub);
  }

  @Patch(':id/members/me')
  @ApiOperation({ summary: 'Update this person’s job title in a space' })
  @ApiOkResponse({ description: 'The updated space membership.' })
  updateMe(
    @CurrentUser() current: SessionTokenPayload,
    @Param('id') workspaceId: string,
    @Body() input: UpdateMembershipDto,
  ): Promise<WorkspaceSummary> {
    return this.workspaces.updateOwnMembership(workspaceId, current.sub, input);
  }
}
