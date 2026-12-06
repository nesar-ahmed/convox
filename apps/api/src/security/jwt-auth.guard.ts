import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import type { Request } from 'express';

import { SessionCookieService } from './session-cookie.service';
import { TokenService, type SessionTokenPayload } from './token.service';

export type AuthenticatedRequest = Request & { user: SessionTokenPayload };

/**
 * Accepts a signed-in session from either the secure browser cookie or an
 * Authorization header. The header form keeps interactive API docs usable.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly tokens: TokenService,
    private readonly cookies: SessionCookieService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const token = this.extractToken(request);

    if (!token) {
      throw new UnauthorizedException('Please sign in to continue.');
    }

    request.user = this.tokens.verify(token);

    return true;
  }

  private extractToken(request: Request): string | undefined {
    const authorization = request.headers.authorization;

    if (authorization?.startsWith('Bearer ')) {
      const token = authorization.slice('Bearer '.length).trim();

      if (token) {
        return token;
      }
    }

    return this.cookies.read(request);
  }
}
