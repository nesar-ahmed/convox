import { ConflictException, UnauthorizedException } from '@nestjs/common';
import type { UserProfile } from '@convox/shared';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AuthService } from './auth.service';
import { hashPassword, verifyPassword } from '../security/password';
import type { TokenService } from '../security/token.service';
import type { User } from '../users/entities/user.entity';
import type { UsersService } from '../users/users.service';
import type { WorkspacesService } from '../workspaces/workspaces.service';

const profile: UserProfile = {
  id: 'user-1',
  name: 'Maya Kim',
  email: 'maya@example.com',
  headline: null,
  bio: null,
  location: null,
  website: null,
  avatarTone: 'acid',
  joinedAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

function makeUser(overrides: Partial<User> = {}): User {
  return {
    id: 'user-1',
    name: 'Maya Kim',
    email: 'maya@example.com',
    passwordHash: 'hash',
    headline: null,
    bio: null,
    location: null,
    website: null,
    avatarTone: 'acid',
    joinedAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-01-01T00:00:00.000Z'),
    ...overrides,
  };
}

describe('AuthService', () => {
  let findByEmail: ReturnType<typeof vi.fn>;
  let createUser: ReturnType<typeof vi.fn>;
  let toProfile: ReturnType<typeof vi.fn>;
  let sign: ReturnType<typeof vi.fn>;
  let createDefaultForUser: ReturnType<typeof vi.fn>;
  let service: AuthService;

  beforeEach(() => {
    findByEmail = vi.fn();
    createUser = vi.fn();
    toProfile = vi.fn(() => profile);
    sign = vi.fn(() => ({
      token: 'signed-token',
      expiresAt: new Date(Date.now() + 3_600_000),
    }));
    createDefaultForUser = vi.fn();

    const users = {
      findByEmail,
      create: createUser,
      toProfile,
    } as unknown as UsersService;
    const tokens = { sign } as unknown as TokenService;
    const workspaces = { createDefaultForUser } as unknown as WorkspacesService;

    service = new AuthService(users, tokens, workspaces);
  });

  it('creates an account with a hashed password and starts a session', async () => {
    let captured: { name: string; email: string; passwordHash: string } | undefined;

    findByEmail.mockResolvedValue(null);
    createUser.mockImplementation(
      async (input: { name: string; email: string; passwordHash: string }) => {
        captured = input;
        return makeUser(input);
      },
    );

    const result = await service.register({
      name: 'Maya Kim',
      email: 'MAYA@EXAMPLE.COM',
      password: 'friendly-pass-phrase',
    });

    expect(findByEmail).toHaveBeenCalledWith('maya@example.com');

    if (!captured) {
      throw new Error('Expected the account to be created.');
    }

    expect(captured.email).toBe('maya@example.com');
    expect(captured.passwordHash).not.toBe('friendly-pass-phrase');
    await expect(verifyPassword('friendly-pass-phrase', captured.passwordHash)).resolves.toBe(true);

    expect(result.accessToken).toBe('signed-token');
    expect(result.user).toEqual(profile);
    expect(createDefaultForUser).toHaveBeenCalledOnce();
  });

  it('refuses to reuse an existing email address', async () => {
    findByEmail.mockResolvedValue(makeUser());

    await expect(
      service.register({
        name: 'Maya Again',
        email: 'maya@example.com',
        password: 'friendly-pass-phrase',
      }),
    ).rejects.toBeInstanceOf(ConflictException);

    expect(createUser).not.toHaveBeenCalled();
    expect(createDefaultForUser).not.toHaveBeenCalled();
  });

  it('signs in with the right password', async () => {
    findByEmail.mockResolvedValue(
      makeUser({ passwordHash: await hashPassword('friendly-pass-phrase') }),
    );

    const result = await service.login({
      email: 'maya@example.com',
      password: 'friendly-pass-phrase',
    });

    expect(result.user).toEqual(profile);
    expect(result.accessToken).toBe('signed-token');
  });

  it('rejects an unknown email and a wrong password', async () => {
    findByEmail.mockResolvedValueOnce(null);
    await expect(
      service.login({ email: 'nobody@example.com', password: 'friendly-pass-phrase' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);

    findByEmail.mockResolvedValue(
      makeUser({ passwordHash: await hashPassword('friendly-pass-phrase') }),
    );
    await expect(
      service.login({ email: 'maya@example.com', password: 'not-the-right-one' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
