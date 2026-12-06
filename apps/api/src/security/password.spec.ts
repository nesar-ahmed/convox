import { describe, expect, it } from 'vitest';

import { hashPassword, verifyPassword } from './password';

describe('password hashing', () => {
  it('stores a salted hash instead of the original password', async () => {
    const password = 'a friendly pass phrase';
    const first = await hashPassword(password);
    const second = await hashPassword(password);

    expect(first).not.toContain(password);
    expect(first).toMatch(/^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/);
    expect(second).not.toBe(first);
  });

  it('accepts the right password and rejects the wrong one', async () => {
    const hash = await hashPassword('a friendly pass phrase');

    await expect(verifyPassword('a friendly pass phrase', hash)).resolves.toBe(true);
    await expect(verifyPassword('not the right one', hash)).resolves.toBe(false);
  });

  it('rejects malformed stored hashes without throwing', async () => {
    await expect(verifyPassword('anything', 'not-a-real-hash')).resolves.toBe(false);
    await expect(verifyPassword('anything', 'scrypt$abc$xyz')).resolves.toBe(false);
  });
});
