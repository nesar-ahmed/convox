import type { AvatarTone } from '../constants';

/**
 * The profile shape returned by the API. It never includes private credentials.
 */
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  headline: string | null;
  bio: string | null;
  location: string | null;
  website: string | null;
  avatarTone: AvatarTone;
  joinedAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: UserProfile;
  accessToken: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UpdateProfileInput {
  name?: string;
  headline?: string | null;
  bio?: string | null;
  location?: string | null;
  website?: string | null;
  avatarTone?: AvatarTone;
}

export interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
}

export interface SuccessResponse {
  success: boolean;
}

export interface SessionUser {
  id: string;
  email: string;
}
