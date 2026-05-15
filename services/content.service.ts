/**
 * LUMINARY — Content Service
 *
 * Data fetching layer for all content types.
 * Uses React Query keys for caching + React Query hooks for components.
 *
 * Stage 2: Replace mock returns with real apiClient calls.
 */

import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
import type {
  Content,
  ContentFilters,
  SortOption,
  PaginatedResponse,
} from '@/types/content'
import type { CategoryId } from '@/constants/site'
import { PAGINATION } from '@/constants/site'

/* ── Query Keys ───────────────────────────────────────────── */

/**
 * Centralized query key factory.
 * Ensures consistent cache invalidation patterns.
 *
 * Usage:
 *   queryClient.invalidateQueries({ queryKey: contentKeys.all })
 *   queryClient.invalidateQueries({ queryKey: contentKeys.category('anime') })
 */
export const contentKeys = {
  all:          ['content']                         as const,
  category:     (cat: CategoryId) =>
                  ['content', cat]                  as const,
  detail:       (cat: CategoryId, slug: string) =>
                  ['content', cat, slug]            as const,
  list:         (cat: CategoryId, filters: ContentFilters) =>
                  ['content', cat, 'list', filters] as const,
  trending:     (cat?: CategoryId) =>
                  ['content', 'trending', cat]      as const,
  recommended:  (userId?: string) =>
                  ['content', 'recommended', userId] as const,
  search:       (query: string) =>
                  ['content', 'search', query]      as const,
} as const

/* ── Mock Data Helpers (Stage 1 only) ─────────────────────── */

async function mockDelay(ms = 400) {
  await new Promise((r) => setTimeout(r, ms))
}

/* ── Fetch Functions ──────────────────────────────────────── */

export async function fetchTrending(
  category?: CategoryId,
  limit = 12
): Promise<Content[]> {
  // TODO Stage 2: return apiClient.get<Content[]>('/content/trending', { params: { category, limit } })
  await mockDelay()
  return []
}

export async function fetchContentList(
  category: CategoryId,
  filters: ContentFilters = {},
  sort: SortOption = 'rating_desc',
  page = 1,
  pageSize: number = PAGINATION.defaultPageSize
): Promise<PaginatedResponse<Content>> {
  // TODO Stage 2: return apiClient.get<PaginatedResponse<Content>>(`/content/${category}`, { params: { ...filters, sort, page, pageSize } })
  await mockDelay()
  return { data: [], total: 0, page, pageSize, hasNextPage: false }
}

export async function fetchContentDetail(
  category: CategoryId,
  slug: string
): Promise<Content | null> {
  // TODO Stage 2: return apiClient.get<Content>(`/content/${category}/${slug}`)
  await mockDelay()
  return null
}

export async function searchContent(
  query: string,
  filters?: ContentFilters
): Promise<Content[]> {
  // TODO Stage 2: return apiClient.get<Content[]>('/content/search', { params: { q: query, ...filters } })
  await mockDelay()
  return []
}

/* ── React Query Hooks ────────────────────────────────────── */

/** Fetch trending content for the homepage */
export function useTrending(category?: CategoryId, limit?: number) {
  return useQuery({
    queryKey: contentKeys.trending(category),
    queryFn:  () => fetchTrending(category, limit),
    staleTime: 1000 * 60 * 10, // 10 minutes
  })
}

/** Fetch paginated content list with filters */
export function useContentList(
  category: CategoryId,
  filters: ContentFilters = {},
  sort: SortOption = 'rating_desc'
) {
  return useInfiniteQuery({
    queryKey:    contentKeys.list(category, filters),
    queryFn:     ({ pageParam = 1 }) =>
                   fetchContentList(category, filters, sort, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasNextPage ? lastPage.page + 1 : undefined,
  })
}

/** Fetch single content item */
export function useContentDetail(category: CategoryId, slug: string) {
  return useQuery({
    queryKey: contentKeys.detail(category, slug),
    queryFn:  () => fetchContentDetail(category, slug),
    enabled:  Boolean(category && slug),
  })
}

/** Search content across all categories */
export function useSearch(query: string, filters?: ContentFilters) {
  return useQuery({
    queryKey: contentKeys.search(query),
    queryFn:  () => searchContent(query, filters),
    enabled:  query.trim().length > 1,
    staleTime: 1000 * 60 * 2,
  })
}
