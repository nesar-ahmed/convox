export type HealthStatus = 'ok' | 'error' | 'shutting_down';
export type HealthIndicatorStatus = 'up' | 'down';

export interface HealthIndicatorResult {
  status: HealthIndicatorStatus;
  message?: string;
  [key: string]: unknown;
}

/**
 * Shape returned by the NestJS Terminus health check at `GET /api/health`.
 * Keeping the contract here lets future web clients consume the API safely.
 */
export interface HealthCheckResponse {
  status: HealthStatus;
  info: Record<string, HealthIndicatorResult>;
  error?: Record<string, HealthIndicatorResult>;
  details: Record<string, HealthIndicatorResult>;
}

export interface ApiError {
  statusCode: number;
  message: string | string[];
  error?: string;
  timestamp?: string;
  path?: string;
}
