import type { AvatarTone } from '@convox/shared';
import type { DataSource } from 'typeorm';

import { hashPassword } from '../../security/password';
import { User } from '../../users/entities/user.entity';

export const DEMO_PASSWORD = 'convox-demo-123';

interface DemoAccount {
  name: string;
  email: string;
  headline: string;
  bio: string;
  location: string;
  website: string | null;
  avatarTone: AvatarTone;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    name: 'Avery Stone',
    email: 'admin@convox.demo',
    headline: 'Administrator, keeper of calm',
    bio: 'I look after the day-to-day so everyone else can do their best work. Ask me about access, settings, or where the good snacks are.',
    location: 'Austin, USA',
    website: null,
    avatarTone: 'rose',
  },
  {
    name: 'Maya Kim',
    email: 'maya@convox.demo',
    headline: 'Founder and company owner',
    bio: 'I help teams turn big ideas into simple, friendly products. Outside work you will find me in the garden or lost in a good book.',
    location: 'Lisbon, Portugal',
    website: 'https://example.com',
    avatarTone: 'lilac',
  },
  {
    name: 'Theo Hart',
    email: 'theo@convox.demo',
    headline: 'Project manager at Field Notes',
    bio: 'I keep projects moving without making a fuss. Good questions, clear notes, and a calm pace are my favourite tools.',
    location: 'Copenhagen, Denmark',
    website: null,
    avatarTone: 'sky',
  },
  {
    name: 'Nia Brooks',
    email: 'nia@convox.demo',
    headline: 'Developer who likes clean edges and kind reviews',
    bio: 'I build the quiet things that make a product feel effortless. Outside work I host neighbourhood gatherings and collect playlists.',
    location: 'New York, USA',
    website: null,
    avatarTone: 'sage',
  },
  {
    name: 'Sam Lee',
    email: 'sam@convox.demo',
    headline: 'Designer, colour enthusiast, detail person',
    bio: 'I make interfaces that feel warm and human. I care about the tiny moments between clicks and the words on the buttons.',
    location: 'Berlin, Germany',
    website: null,
    avatarTone: 'peach',
  },
  {
    name: 'Rae Patel',
    email: 'rae@convox.demo',
    headline: 'Here to learn, help, and make things a little better',
    bio: 'A curious teammate with a soft spot for good documentation and great coffee. Always happy to lend a hand.',
    location: 'Toronto, Canada',
    website: null,
    avatarTone: 'acid',
  },
];

export interface SeedUsersResult {
  created: string[];
  updated: string[];
}

/**
 * Adds or refreshes the demo people. Running this more than once is safe:
 * existing accounts keep their password, while their role and profile details
 * are brought back in line with the seed.
 */
export async function seedUsers(dataSource: DataSource): Promise<SeedUsersResult> {
  const users = dataSource.getRepository(User);
  const result: SeedUsersResult = { created: [], updated: [] };

  for (const account of DEMO_ACCOUNTS) {
    const existing = await users.findOne({ where: { email: account.email } });

    if (existing) {
      existing.name = account.name;
      existing.headline = account.headline;
      existing.bio = account.bio;
      existing.location = account.location;
      existing.website = account.website;
      existing.avatarTone = account.avatarTone;

      await users.save(existing);
      result.updated.push(account.email);
      continue;
    }

    await users.save(
      users.create({
        ...account,
        passwordHash: await hashPassword(DEMO_PASSWORD),
      }),
    );

    result.created.push(account.email);
  }

  return result;
}
