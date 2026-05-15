import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Core Utilities
   ───────────────────────────────────────────────────────────── */

/* ── Tailwind Class Merging ───────────────────────────────── */

/**
 * Merge Tailwind classes safely, resolving conflicts.
 * The foundational utility used throughout the project.
 *
 * @example
 * cn('px-4 py-2', 'px-6') // → 'py-2 px-6'
 * cn('text-sm', isLarge && 'text-lg') // conditional
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/* ── Formatting ───────────────────────────────────────────── */

/**
 * Format large numbers with K/M/B suffixes.
 * @example formatCount(1500) → '1.5K'
 */
export function formatCount(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000)         return `${(n / 1_000).toFixed(1)}K`
  return n.toString()
}

/**
 * Format a decimal rating to display form.
 * @example formatRating(8.7432) → '8.7'
 */
export function formatRating(rating: number, decimals = 1): string {
  return rating.toFixed(decimals)
}

/**
 * Format runtime in minutes to 'Xh Ym' string.
 * @example formatRuntime(142) → '2h 22m'
 */
export function formatRuntime(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h === 0) return `${m}m`
  if (m === 0) return `${h}h`
  return `${h}h ${m}m`
}

/**
 * Format a year range for ongoing series.
 * @example formatYearRange(2020, null) → '2020–'
 * @example formatYearRange(2018, 2022) → '2018–2022'
 */
export function formatYearRange(
  start: number,
  end: number | null
): string {
  return end ? `${start}–${end}` : `${start}–`
}

/* ── String Utilities ─────────────────────────────────────── */

/**
 * Truncate a string to a max character length, appending ellipsis.
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength - 1) + '…'
}

/**
 * Convert a string to a URL-safe slug.
 * @example slugify('Attack on Titan') → 'attack-on-titan'
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Capitalize the first letter of a string.
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * Convert camelCase/PascalCase to readable text.
 * @example humanize('createdAt') → 'Created At'
 */
export function humanize(str: string): string {
  return str
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase())
    .trim()
}

/* ── Array Utilities ──────────────────────────────────────── */

/**
 * Shuffle an array (Fisher-Yates).
 */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Get unique items from array by key.
 */
export function uniqueBy<T, K>(arr: T[], keyFn: (item: T) => K): T[] {
  const seen = new Set<K>()
  return arr.filter((item) => {
    const key = keyFn(item)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

/**
 * Group array items by a key.
 */
export function groupBy<T, K extends string | number>(
  arr: T[],
  keyFn: (item: T) => K
): Record<K, T[]> {
  return arr.reduce((acc, item) => {
    const key = keyFn(item)
    ;(acc[key] ??= []).push(item)
    return acc
  }, {} as Record<K, T[]>)
}

/* ── URL Utilities ────────────────────────────────────────── */

/**
 * Build a content URL from category and ID.
 * @example contentUrl('anime', 'attack-on-titan') → '/anime/attack-on-titan'
 */
export function contentUrl(category: string, slug: string): string {
  return `/${category}/${slug}`
}

/**
 * Build a search URL with query params.
 */
export function searchUrl(query: string, params?: Record<string, string>): string {
  const url = new URL('/search', 'https://placeholder.com')
  url.searchParams.set('q', query)
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v))
  }
  return url.pathname + url.search
}

/* ── DOM / Browser Utilities ──────────────────────────────── */

/**
 * Check if code is running in browser (not SSR).
 */
export const isBrowser = typeof window !== 'undefined'

/**
 * Check if user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (!isBrowser) return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Wait for a given number of milliseconds.
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
