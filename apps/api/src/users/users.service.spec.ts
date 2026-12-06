import { BadRequestException, UnauthorizedException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { User } from './entities/user.entity';
import { UsersService } from './users.service';
import { hashPassword, verifyPassword } from '../security/password';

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
    updatedAt: new Date('2026-02-01T00:00:00.000Z'),
    ...overrides,
  };
}

describe('UsersService', () => {
  let findOne: ReturnType<typeof vi.fn>;
  let save: ReturnType<typeof vi.fn>;
  let create: ReturnType<typeof vi.fn>;
  let service: UsersService;

  beforeEach(() => {
    findOne = vi.fn();
    save = vi.fn(async (user: User) => user);
    create = vi.fn((input: Partial<User>) => makeUser(input));

    const repository = {
      findOne,
      save,
      create,
    } as unknown as Repository<User>;

    service = new UsersService(repository);
  });

  it('returns the signed-in person or asks them to sign in again', async () => {
    findOne.mockResolvedValueOnce(null);
    await expect(service.findById('missing')).rejects.toBeInstanceOf(UnauthorizedException);

    const user = makeUser();
    findOne.mockResolvedValueOnce(user);
    await expect(service.findById('user-1')).resolves.toBe(user);
  });

  it('maps private data away from the public profile', () => {
    const result = service.toProfile(makeUser());

    expect(result).toEqual({
      id: 'user-1',
      name: 'Maya Kim',
      email: 'maya@example.com',
      headline: null,
      bio: null,
      location: null,
      website: null,
      avatarTone: 'acid',
      joinedAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-02-01T00:00:00.000Z',
    });
    expect(result).not.toHaveProperty('passwordHash');
  });

  it('updates only the profile fields that were supplied', async () => {
    const user = makeUser();
    findOne.mockResolvedValue(user);

    const result = await service.updateProfile('user-1', {
      headline: 'Product designer',
      bio: 'I make friendly things.',
      location: 'Lisbon',
      website: 'https://example.com',
      avatarTone: 'lilac',
    });

    expect(result).toMatchObject({
      headline: 'Product designer',
      bio: 'I make friendly things.',
      location: 'Lisbon',
      website: 'https://example.com',
      avatarTone: 'lilac',
    });
    expect(result.name).toBe('Maya Kim');
    expect(save).toHaveBeenCalledWith(user);
  });

  it('rejects a password change when the current password is wrong', async () => {
    findOne.mockResolvedValue(makeUser({ passwordHash: await hashPassword('friendly-pass') }));

    await expect(
      service.changePassword('user-1', {
        currentPassword: 'not-the-right-one',
        newPassword: 'a-new-friendly-pass',
      }),
    ).rejects.toBeInstanceOf(BadRequestException);

    expect(save).not.toHaveBeenCalled();
  });

  it('stores a fresh hash after a successful password change', async () => {
    const user = makeUser({ passwordHash: await hashPassword('friendly-pass') });
    findOne.mockResolvedValue(user);

    await service.changePassword('user-1', {
      currentPassword: 'friendly-pass',
      newPassword: 'a-new-friendly-pass',
    });

    expect(save).toHaveBeenCalledWith(user);
    await expect(verifyPassword('a-new-friendly-pass', user.passwordHash)).resolves.toBe(true);
    await expect(verifyPassword('friendly-pass', user.passwordHash)).resolves.toBe(false);
  });
});
