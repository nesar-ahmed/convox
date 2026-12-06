import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import type { UserProfile } from '@convox/shared';

import type { LoginDto } from './dto/login.dto';
import type { RegisterDto } from './dto/register.dto';
import { hashPassword, verifyPassword } from '../security/password';
import { TokenService } from '../security/token.service';
import type { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { WorkspacesService } from '../workspaces/workspaces.service';

export interface SessionResult {
  user: UserProfile;
  accessToken: string;
  expiresAt: Date;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly tokens: TokenService,
    private readonly workspaces: WorkspacesService,
  ) {}

  async register(input: RegisterDto): Promise<SessionResult> {
    const email = input.email.trim().toLowerCase();
    const existing = await this.users.findByEmail(email);

    if (existing) {
      throw new ConflictException('An account with this email already exists. Please sign in.');
    }

    const user = await this.users.create({
      name: input.name,
      email,
      passwordHash: await hashPassword(input.password),
    });

    await this.workspaces.createDefaultForUser(user);

    return this.createSession(user);
  }

  async login(input: LoginDto): Promise<SessionResult> {
    const user = await this.users.findByEmail(input.email);
    const matches = user ? await verifyPassword(input.password, user.passwordHash) : false;

    if (!user || !matches) {
      throw new UnauthorizedException(
        'That email and password do not match. Please check and try again.',
      );
    }

    return this.createSession(user);
  }

  private createSession(user: User): SessionResult {
    const { token, expiresAt } = this.tokens.sign(user);
    const profile = this.users.toProfile(user);

    return {
      user: profile,
      accessToken: token,
      expiresAt,
    };
  }
}
