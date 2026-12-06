import {
  API_ROUTES,
  type AuthResponse,
  type ChangePasswordInput,
  type LoginInput,
  type RegisterInput,
  type SuccessResponse,
  type UpdateProfileInput,
  type UserProfile,
} from '@convox/shared';

import { apiRequest } from '@/lib/api-client';

export function register(input: RegisterInput): Promise<AuthResponse> {
  return apiRequest<AuthResponse>(API_ROUTES.auth.register, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function login(input: LoginInput): Promise<AuthResponse> {
  return apiRequest<AuthResponse>(API_ROUTES.auth.login, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}

export function logout(): Promise<SuccessResponse> {
  return apiRequest<SuccessResponse>(API_ROUTES.auth.logout, { method: 'POST' });
}

export function getCurrentUser(): Promise<UserProfile> {
  return apiRequest<UserProfile>(API_ROUTES.auth.me);
}

export function updateProfile(input: UpdateProfileInput): Promise<UserProfile> {
  return apiRequest<UserProfile>(API_ROUTES.profile.me, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}

export function changePassword(input: ChangePasswordInput): Promise<SuccessResponse> {
  return apiRequest<SuccessResponse>(API_ROUTES.profile.password, {
    method: 'PATCH',
    body: JSON.stringify(input),
  });
}
