/**
 * LUMINARY — App Configuration
 *
 * Centralized environment variable access with type safety.
 * Throws clearly if required env vars are missing.
 *
 * Usage:
 *   import { config } from '@/config/app'
 *   console.log(config.apiUrl)
 */

function requireEnv(key: string): string {
  const value = process.env[key]
  if (!value) {
    // In production, throw. In dev, warn.
    if (process.env.NODE_ENV === 'production') {
      throw new Error(`Missing required environment variable: ${key}`)
    }
    console.warn(`[Config] Missing env var: ${key}`)
    return ''
  }
  return value
}

function optionalEnv(key: string, fallback: string): string {
  return process.env[key] ?? fallback
}

/* ── App Config ───────────────────────────────────────────── */

export const config = {
  // App
  appName:      'KozumiHub',
  appUrl:       optionalEnv('NEXT_PUBLIC_APP_URL', 'http://localhost:3000'),
  nodeEnv:      optionalEnv('NODE_ENV', 'development'),
  isDev:        process.env.NODE_ENV === 'development',
  isProd:       process.env.NODE_ENV === 'production',

  // API
  apiUrl:       optionalEnv('NEXT_PUBLIC_API_URL', '/api'),
  apiVersion:   optionalEnv('NEXT_PUBLIC_API_VERSION', 'v1'),

  // Auth (Stage 2)
  // authSecret:  requireEnv('AUTH_SECRET'),
  // authUrl:     optionalEnv('NEXTAUTH_URL', 'http://localhost:3000'),

  // External APIs (Stage 2+)
  // tmdbApiKey:  optionalEnv('TMDB_API_KEY', ''),
  // malClientId: optionalEnv('MAL_CLIENT_ID', ''),
  // googleBooksApiKey: optionalEnv('GOOGLE_BOOKS_API_KEY', ''),
  // igdbClientId: optionalEnv('IGDB_CLIENT_ID', ''),

  // Feature Flags
  features: {
    search:         optionalEnv('NEXT_PUBLIC_FF_SEARCH', 'true') === 'true',
    aiRecommend:    optionalEnv('NEXT_PUBLIC_FF_AI_RECOMMEND', 'false') === 'true',
    socialFeatures: optionalEnv('NEXT_PUBLIC_FF_SOCIAL', 'false') === 'true',
    lists:          optionalEnv('NEXT_PUBLIC_FF_LISTS', 'false') === 'true',
  },
} as const

export type AppConfig = typeof config
