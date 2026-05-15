/**
 * LUMINARY — API Client Foundation
 *
 * Base HTTP client for all API communication.
 * Built for flexibility — swap backend without changing service layer.
 *
 * Stage 2+: Replace mock data with real API endpoints.
 */

import type { ApiResponse, ApiError } from '@/types/content'

/* ── Config ───────────────────────────────────────────────── */

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? '/api'

const DEFAULT_HEADERS: HeadersInit = {
  'Content-Type': 'application/json',
}

/* ── Error Handling ───────────────────────────────────────── */

export class KozumiHubApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public status?: number,
    public details?: Record<string, unknown>
  ) {
    super(message)
    this.name = 'KozumiHubApiError'
  }
}

/* ── Request Builder ──────────────────────────────────────── */

interface RequestOptions extends Omit<RequestInit, 'body'> {
  params?: Record<string, string | number | boolean | undefined>
  body?:   unknown
  token?:  string
}

async function request<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { params, body, token, ...fetchOptions } = options

  // Build URL with query params
  const url = new URL(`${API_BASE_URL}${endpoint}`, 'https://placeholder.com')
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) {
        url.searchParams.set(k, String(v))
      }
    })
  }

  // Build headers
  const headers: HeadersInit = {
    ...DEFAULT_HEADERS,
    ...fetchOptions.headers,
  }
  if (token) {
    ;(headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  }

  // Make request
  const res = await fetch(url.pathname + url.search, {
    ...fetchOptions,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  // Handle non-JSON responses
  const contentType = res.headers.get('content-type')
  if (!contentType?.includes('application/json')) {
    if (!res.ok) {
      throw new KozumiHubApiError(
        'NETWORK_ERROR',
        `HTTP ${res.status}: ${res.statusText}`,
        res.status
      )
    }
    return res.text() as unknown as T
  }

  const data = (await res.json()) as ApiResponse<T>

  if (!res.ok || !data.success) {
    const error = (data as { success: false; error: ApiError }).error
    throw new KozumiHubApiError(
      error?.code ?? 'UNKNOWN_ERROR',
      error?.message ?? 'An unknown error occurred',
      res.status,
      error?.details
    )
  }

  return (data as { success: true; data: T }).data
}

/* ── HTTP Methods ─────────────────────────────────────────── */

export const apiClient = {
  get:    <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: 'GET' }),

  post:   <T>(endpoint: string, body: unknown, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: 'POST', body }),

  put:    <T>(endpoint: string, body: unknown, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: 'PUT', body }),

  patch:  <T>(endpoint: string, body: unknown, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: 'PATCH', body }),

  delete: <T>(endpoint: string, options?: RequestOptions) =>
    request<T>(endpoint, { ...options, method: 'DELETE' }),
}
