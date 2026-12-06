import type { Request, Response } from 'express';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { AppConfig, AuthConfig } from '../config/configuration';

@Injectable()
export class SessionCookieService {
  private readonly name: string;
  private readonly secure: boolean;

  constructor(configService: ConfigService) {
    const auth = configService.getOrThrow<AuthConfig>('auth');
    const app = configService.getOrThrow<AppConfig>('app');

    this.name = auth.cookieName;
    this.secure = app.environment === 'production';
  }

  get cookieName(): string {
    return this.name;
  }

  read(request: Request): string | undefined {
    const header = request.headers.cookie;

    if (!header) {
      return undefined;
    }

    for (const part of header.split(';')) {
      const trimmed = part.trim();
      const separator = trimmed.indexOf('=');

      if (separator === -1) {
        continue;
      }

      const key = trimmed.slice(0, separator);

      if (key === this.name) {
        return decodeURIComponent(trimmed.slice(separator + 1));
      }
    }

    return undefined;
  }

  set(response: Response, token: string, expiresAt: Date): void {
    response.cookie(this.name, token, {
      httpOnly: true,
      secure: this.secure,
      sameSite: 'lax',
      path: '/',
      expires: expiresAt,
    });
  }

  clear(response: Response): void {
    response.clearCookie(this.name, {
      httpOnly: true,
      secure: this.secure,
      sameSite: 'lax',
      path: '/',
    });
  }
}
