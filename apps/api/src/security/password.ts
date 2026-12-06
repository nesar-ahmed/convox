import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);
const KEY_LENGTH = 64;
const PREFIX = 'scrypt';

/**
 * Hashes a password with a unique salt using a deliberately slow key function.
 * The stored value never contains the original password.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer;

  return `${PREFIX}$${salt}$${derivedKey.toString('hex')}`;
}

/**
 * Checks a password against a stored hash without leaking timing information.
 */
export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
  try {
    const [prefix, salt, hash] = storedHash.split('$');

    if (prefix !== PREFIX || !salt || !hash) {
      return false;
    }

    const expected = Buffer.from(hash, 'hex');
    const derivedKey = (await scryptAsync(password, salt, KEY_LENGTH)) as Buffer;

    if (expected.length !== derivedKey.length) {
      return false;
    }

    return timingSafeEqual(expected, derivedKey);
  } catch {
    return false;
  }
}
