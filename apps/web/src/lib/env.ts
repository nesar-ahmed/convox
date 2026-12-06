import { API_ROUTES, DEFAULT_API_URL } from '@convox/shared';

const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL).replace(/\/+$/, '');

export const env = {
  apiUrl,
  apiDocsUrl: `${apiUrl}/docs`,
  healthUrl: `${apiUrl}${API_ROUTES.health}`,
} as const;
