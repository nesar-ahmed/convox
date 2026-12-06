import { UnauthorizedException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { describe, expect, it } from 'vitest';

import { TokenService } from './token.service';

function createService(tokenTtlSeconds = 3_600): TokenService {
  const configService = {
    getOrThrow: () => ({
      secret: 'a-test-secret-that-is-long-enough',
      tokenTtlSeconds,
      cookieName: 'convox_session',
    }),
  } as unknown as ConfigService;

  return new TokenService(configService);
}

describe('TokenService', () => {
  it('signs a token that can be verified', () => {
    const service = createService();
    const { token, expiresAt } = service.sign({ id: 'user-1', email: 'maya@example.com' });

    expect(token.split('.')).toHaveLength(3);
    expect(expiresAt.getTime()).toBeGreaterThan(Date.now());

    const payload = service.verify(token);
    expect(payload.sub).toBe('user-1');
    expect(payload.email).toBe('maya@example.com');
  });

  it('rejects a token whose signature was changed', () => {
    const service = createService();
    const { token } = service.sign({ id: 'user-1', email: 'maya@example.com' });
    const tampered = `${token.slice(0, -1)}${token.endsWith('a') ? 'b' : 'a'}`;

    expect(() => service.verify(tampered)).toThrow(UnauthorizedException);
  });

  it('rejects a token that has already expired', () => {
    const service = createService(-10);
    const { token } = service.sign({ id: 'user-1', email: 'maya@example.com' });

    expect(() => service.verify(token)).toThrow(UnauthorizedException);
  });

  it('rejects a token that is not shaped like a session token', () => {
    const service = createService();

    expect(() => service.verify('not-a-token')).toThrow(UnauthorizedException);
  });
});
