import type { Response } from 'express';
import { Body, Controller, Get, HttpCode, Post, Res, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { AuthResponse, SuccessResponse, UserProfile } from '@convox/shared';

import { AuthService, type SessionResult } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { CurrentUser } from '../security/current-user.decorator';
import { JwtAuthGuard } from '../security/jwt-auth.guard';
import { SessionCookieService } from '../security/session-cookie.service';
import type { SessionTokenPayload } from '../security/token.service';
import { UsersService } from '../users/users.service';

@ApiTags('Account')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly users: UsersService,
    private readonly cookies: SessionCookieService,
  ) {}

  @Post('register')
  @ApiOperation({ summary: 'Create an account' })
  @ApiCreatedResponse({ description: 'The account was created and signed in.' })
  @ApiConflictResponse({ description: 'An account already uses this email address.' })
  async register(
    @Body() input: RegisterDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthResponse> {
    const session = await this.auth.register(input);
    return this.completeSession(response, session);
  }

  @Post('login')
  @HttpCode(200)
  @ApiOperation({ summary: 'Sign in to an account' })
  @ApiOkResponse({ description: 'The account was signed in.' })
  @ApiUnauthorizedResponse({ description: 'The email and password do not match.' })
  async login(
    @Body() input: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthResponse> {
    const session = await this.auth.login(input);
    return this.completeSession(response, session);
  }

  @Post('logout')
  @HttpCode(200)
  @ApiOperation({ summary: 'Sign out' })
  @ApiOkResponse({ description: 'The browser session was cleared.' })
  logout(@Res({ passthrough: true }) response: Response): SuccessResponse {
    this.cookies.clear(response);
    return { success: true };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Read the signed-in account' })
  @ApiOkResponse({ description: 'The signed-in profile.' })
  @ApiUnauthorizedResponse({ description: 'The visitor is not signed in.' })
  async me(@CurrentUser() current: SessionTokenPayload): Promise<UserProfile> {
    const user = await this.users.findById(current.sub);
    return this.users.toProfile(user);
  }

  private completeSession(response: Response, session: SessionResult): AuthResponse {
    this.cookies.set(response, session.accessToken, session.expiresAt);

    return {
      user: session.user,
      accessToken: session.accessToken,
    };
  }
}
