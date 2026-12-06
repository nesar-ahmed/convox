import { createHmac, timingSafeEqual } from 'node:crypto';

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import type { AuthConfig } from '../config/configuration';

export interface SessionTokenPayload {
  sub: string;
  email: string;
  iat: number;
  exp: number;
}

interface EncodedHeader {
  alg: 'HS256';
  typ: 'JWT';
}

const encode = (value: unknown): string => Buffer.from(JSON.stringify(value)).toString('base64url');

const decode = <T>(value: string): T => JSON.parse(Buffer.from(value, 'base64url').toString()) as T;

@Injectable()
export class TokenService {
  private readonly secret: string;
  private readonly ttlSeconds: number;

  constructor(configService: ConfigService) {
    const auth = configService.getOrThrow<AuthConfig>('auth');
    this.secret = auth.secret;
    this.ttlSeconds = auth.tokenTtlSeconds;
  }

  get lifetimeSeconds(): number {
    return this.ttlSeconds;
  }

  sign(user: { id: string; email: string }): { token: string; expiresAt: Date } {
    const issuedAt = Math.floor(Date.now() / 1000);
    const expiresAt = issuedAt + this.ttlSeconds;
    const header: EncodedHeader = { alg: 'HS256', typ: 'JWT' };
    const payload: SessionTokenPayload = {
      sub: user.id,
      email: user.email,
      iat: issuedAt,
      exp: expiresAt,
    };

    const unsigned = `${encode(header)}.${encode(payload)}`;
    const signature = this._sign(unsigned);

    return {
      token: `${unsigned}.${signature}`,
      expiresAt: new Date(expiresAt * 1000),
    };
  }

  verify(token: string): SessionTokenPayload {
    const parts = token.split('.');

    if (parts.length !== 3) {
      throw new UnauthorizedException('Please sign in again to continue.');
    }

    const [encodedHeader, encodedPayload, providedSignature] = parts as [string, string, string];
    const expectedSignature = this._sign(`${encodedHeader}.${encodedPayload}`);

    const expectedBuffer = Buffer.from(expectedSignature);
    const providedBuffer = Buffer.from(providedSignature);

    if (
      expectedBuffer.length !== providedBuffer.length ||
      !timingSafeEqual(expectedBuffer, providedBuffer)
    ) {
      throw new UnauthorizedException('Please sign in again to continue.');
    }

    let payload: SessionTokenPayload;

    try {
      payload = decode<SessionTokenPayload>(encodedPayload);
    } catch {
      throw new UnauthorizedException('Please sign in again to continue.');
    }

    if (
      typeof payload.sub !== 'string' ||
      typeof payload.email !== 'string' ||
      typeof payload.exp !== 'number' ||
      payload.exp * 1000 <= Date.now()
    ) {
      throw new UnauthorizedException('Your session has ended. Please sign in again.');
    }

    return payload;
  }

  private _sign(value: string): string {
    return createHmac('sha256', this.secret).update(value).digest('base64url');
  }
}
