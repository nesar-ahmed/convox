import { env } from '@/lib/env';

export class ApiRequestError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${env.apiUrl}${path}`, {
      ...init,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...init.headers,
      },
    });
  } catch {
    throw new ApiRequestError(
      'We could not reach your account right now. Please check your connection and try again.',
      0,
    );
  }

  if (!response.ok) {
    let message =
      response.status === 401
        ? 'Please sign in to continue.'
        : 'Something went wrong. Please try again in a moment.';

    try {
      const body = (await response.json()) as { message?: unknown };

      if (typeof body.message === 'string') {
        message = body.message;
      } else if (Array.isArray(body.message) && typeof body.message[0] === 'string') {
        message = body.message[0];
      }
    } catch {
      // Keep the friendly fallback when a response has no readable message.
    }

    throw new ApiRequestError(message, response.status);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
