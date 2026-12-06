export const APP_NAME = 'Convox';
export const APP_VERSION = '0.2.0';
export const APP_DESCRIPTION =
  'A warm, simple home for team conversations, shared ideas, and the people you work with.';

export const DEFAULT_WEB_URL = 'http://localhost:3000';
export const DEFAULT_API_URL = 'http://localhost:4000';

/**
 * Name of the browser cookie that carries the signed-in session. It is shared
 * so the web app can make sensible decisions about protected pages.
 */
export const SESSION_COOKIE_NAME = 'convox_session';

/**
 * Colour choices available for a person's profile. Each tone maps to a soft,
 * friendly palette in the interface.
 */
export const AVATAR_TONES = ['acid', 'lilac', 'sky', 'peach', 'rose', 'sage'] as const;

export type AvatarTone = (typeof AVATAR_TONES)[number];

/**
 * Access roles belong to a workspace membership, not to the account itself.
 * Job titles such as developer or designer are profile information and are
 * deliberately kept separate from permissions.
 */
export const WORKSPACE_ACCESS_ROLES = ['owner', 'admin', 'member', 'guest'] as const;

export type WorkspaceAccessRole = (typeof WORKSPACE_ACCESS_ROLES)[number];

export const API_ROUTES = {
  health: '/api/health',
  auth: {
    register: '/api/auth/register',
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    me: '/api/auth/me',
  },
  profile: {
    me: '/api/users/me',
    password: '/api/users/me/password',
  },
  workspaces: '/api/workspaces',
} as const;
