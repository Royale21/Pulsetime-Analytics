import { env } from "@/lib/env";
import type { ApiErrorBody, QueryParams } from "@/types/api";

/** Typed error thrown by every service call. UI layer catches this, not raw fetch errors. */
export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string | undefined;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
  }
}

function buildUrl(path: string, params?: QueryParams): string {
  // Strip leading "/" — otherwise URL resolution discards the /api base path.
  const cleanPath = path.replace(/^\//, "");
  const url = new URL(cleanPath, `${env.NEXT_PUBLIC_API_URL}/`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

async function request<T>(
  path: string,
  init?: RequestInit,
  params?: QueryParams,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(buildUrl(path, params), {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
    });
  } catch {
    throw new ApiClientError("Network request failed", 0, "NETWORK_ERROR");
  }

  if (!response.ok) {
    const body = (await response
      .json()
      .catch(() => null)) as ApiErrorBody | null;
    throw new ApiClientError(
      body?.message ?? `Request failed (${response.status})`,
      response.status,
      body?.code,
    );
  }

  return (await response.json()) as T;
}

/**
 * Framework-free HTTP client. No React, no Zustand, no navigation here —
 * callers (hooks / stores / server components) decide what to do with errors.
 */
export const apiClient = {
  get<T>(path: string, params?: QueryParams): Promise<T> {
    return request<T>(path, { method: "GET" }, params);
  },
  post<T>(path: string, body?: unknown): Promise<T> {
    return request<T>(path, {
      method: "POST",
      body: JSON.stringify(body ?? {}),
    });
  },
};

export { buildUrl };
