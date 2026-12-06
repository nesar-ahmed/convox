import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { SuccessResponse, UserProfile } from '@convox/shared';

import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { UsersService } from './users.service';
import { CurrentUser } from '../security/current-user.decorator';
import { JwtAuthGuard } from '../security/jwt-auth.guard';
import type { SessionTokenPayload } from '../security/token.service';

@ApiTags('Profile')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({ description: 'The visitor is not signed in.' })
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Read the signed-in profile' })
  @ApiOkResponse({ description: 'The signed-in person’s profile.' })
  async me(@CurrentUser() current: SessionTokenPayload): Promise<UserProfile> {
    const user = await this.users.findById(current.sub);
    return this.users.toProfile(user);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update the signed-in profile' })
  @ApiOkResponse({ description: 'The updated profile.' })
  async update(
    @CurrentUser() current: SessionTokenPayload,
    @Body() input: UpdateProfileDto,
  ): Promise<UserProfile> {
    const user = await this.users.updateProfile(current.sub, input);
    return this.users.toProfile(user);
  }

  @Patch('me/password')
  @ApiOperation({ summary: 'Change the signed-in password' })
  @ApiOkResponse({ description: 'The password was changed.' })
  async changePassword(
    @CurrentUser() current: SessionTokenPayload,
    @Body() input: ChangePasswordDto,
  ): Promise<SuccessResponse> {
    await this.users.changePassword(current.sub, input);
    return { success: true };
  }
}
