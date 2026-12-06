import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { UserProfile } from '@convox/shared';
import { Repository } from 'typeorm';

import type { ChangePasswordDto } from './dto/change-password.dto';
import type { UpdateProfileDto } from './dto/update-profile.dto';
import { User } from './entities/user.entity';
import { hashPassword, verifyPassword } from '../security/password';

interface CreateUserInput {
  name: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.users.findOne({ where: { email: email.trim().toLowerCase() } });
  }

  async findById(id: string): Promise<User> {
    const user = await this.users.findOne({ where: { id } });

    if (!user) {
      throw new UnauthorizedException('Your account could not be found. Please sign in again.');
    }

    return user;
  }

  async create(input: CreateUserInput): Promise<User> {
    const user = this.users.create({
      name: input.name,
      email: input.email,
      passwordHash: input.passwordHash,
      headline: null,
      bio: null,
      location: null,
      website: null,
      avatarTone: 'acid',
    });

    return this.users.save(user);
  }

  async updateProfile(id: string, input: UpdateProfileDto): Promise<User> {
    const user = await this.findById(id);

    if (input.name !== undefined) {
      user.name = input.name;
    }

    if (input.headline !== undefined) {
      user.headline = input.headline;
    }

    if (input.bio !== undefined) {
      user.bio = input.bio;
    }

    if (input.location !== undefined) {
      user.location = input.location;
    }

    if (input.website !== undefined) {
      user.website = input.website;
    }

    if (input.avatarTone !== undefined) {
      user.avatarTone = input.avatarTone;
    }

    return this.users.save(user);
  }

  async changePassword(id: string, input: ChangePasswordDto): Promise<void> {
    const user = await this.findById(id);
    const matches = await verifyPassword(input.currentPassword, user.passwordHash);

    if (!matches) {
      throw new BadRequestException("Your current password isn't right. Please try again.");
    }

    if (input.currentPassword === input.newPassword) {
      throw new BadRequestException('Please choose a password you have not used before.');
    }

    user.passwordHash = await hashPassword(input.newPassword);
    await this.users.save(user);
  }

  toProfile(user: User): UserProfile {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      headline: user.headline,
      bio: user.bio,
      location: user.location,
      website: user.website,
      avatarTone: user.avatarTone,
      joinedAt: user.joinedAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }
}
