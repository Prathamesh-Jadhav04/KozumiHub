/**
 * LUMINARY — Core Content Types
 *
 * Central type definitions for the entertainment content domain.
 * All content models derive from or compose these base types.
 */

import type { CategoryId } from '@/constants/site'

/* ── Base Entity ──────────────────────────────────────────── */

/** Shared fields for all content entities */
export interface BaseContent {
  id:          string
  slug:        string
  title:       string
  description: string
  coverImage:  string
  bannerImage?: string
  genres:      Genre[]
  tags:        string[]
  rating:      number      // 0–10 scale
  ratingCount: number
  status:      ContentStatus
  language:    string
  category:    CategoryId
  createdAt:   string      // ISO 8601
  updatedAt:   string
}

/* ── Content Status ───────────────────────────────────────── */

export type ContentStatus =
  | 'ongoing'
  | 'completed'
  | 'hiatus'
  | 'upcoming'
  | 'cancelled'

/* ── Genre ────────────────────────────────────────────────── */

export interface Genre {
  id:    string
  name:  string
  slug:  string
  color?: string
}

/* ── Media Types ──────────────────────────────────────────── */

export interface Anime extends BaseContent {
  category: 'anime'
  type:         AnimeType
  episodes:     number | null      // null if ongoing
  episodeDuration: number          // minutes
  studio:       Studio[]
  season:       AnimeSeason | null
  year:         number
  source:       AnimeSource
  ageRating:    AgeRating
}

export type AnimeType    = 'tv' | 'movie' | 'ova' | 'ona' | 'special' | 'manga'
export type AnimeSeason  = 'winter' | 'spring' | 'summer' | 'fall'
export type AnimeSource  = 'manga' | 'light_novel' | 'original' | 'visual_novel' | 'game' | 'other'

export interface Movie extends BaseContent {
  category: 'movies'
  type:       MovieType
  runtime:    number              // minutes
  director:   Person[]
  cast:       Person[]
  studio:     Studio[]
  year:       number
  country:    string[]
  ageRating:  AgeRating
  budget?:    number
  boxOffice?: number
}

export type MovieType = 'movie' | 'tv_show' | 'mini_series' | 'documentary' | 'short'

export interface Book extends BaseContent {
  category: 'books'
  type:       BookType
  authors:    Person[]
  publisher:  string
  pageCount:  number | null
  isbn?:      string
  year:       number
  series?:    string
  seriesPart?: number
}

export type BookType = 'novel' | 'manga' | 'light_novel' | 'graphic_novel' | 'non_fiction' | 'poetry'

export interface Game extends BaseContent {
  category: 'games'
  type:       GameType
  developer:  Studio[]
  publisher:  Studio[]
  platforms:  Platform[]
  year:       number
  ageRating:  AgeRating
  modes:      GameMode[]
}

export type GameType = 'video_game' | 'board_game' | 'card_game' | 'tabletop_rpg'
export type Platform = 'pc' | 'ps5' | 'ps4' | 'xbox' | 'switch' | 'mobile' | 'web'
export type GameMode = 'single_player' | 'multiplayer' | 'co_op' | 'mmo'

export interface Podcast extends BaseContent {
  category: 'podcasts'
  type:       PodcastType
  hosts:      Person[]
  network:    string | null
  episodeCount: number
  avgEpisodeDuration: number    // minutes
  updateFrequency: string
  feedUrl?:   string
}

export type PodcastType = 'interview' | 'narrative' | 'educational' | 'fiction' | 'news' | 'comedy'

/* ── Supporting Types ─────────────────────────────────────── */

export interface Person {
  id:       string
  name:     string
  slug:     string
  role?:    string
  image?:   string
}

export interface Studio {
  id:     string
  name:   string
  slug:   string
  logo?:  string
}

export type AgeRating = 'G' | 'PG' | 'PG-13' | 'R' | 'NC-17' | 'TV-Y' | 'TV-G' | 'TV-PG' | 'TV-14' | 'TV-MA'

/* ── Union Content Type ───────────────────────────────────── */

export type Content = Anime | Movie | Book | Game | Podcast

/* ── User Types ───────────────────────────────────────────── */

export interface User {
  id:          string
  username:    string
  displayName: string
  avatar?:     string
  bio?:        string
  joinedAt:    string
  following:   number
  followers:   number
  isVerified:  boolean
}

export type WatchStatus =
  | 'planned'
  | 'in_progress'
  | 'completed'
  | 'on_hold'
  | 'dropped'

export interface UserContentEntry {
  contentId:   string
  category:    CategoryId
  status:      WatchStatus
  userRating?: number      // 0–10
  progress?:   number      // episode/page/etc.
  notes?:      string
  addedAt:     string
  updatedAt:   string
}

export interface Review {
  id:        string
  userId:    string
  user:      User
  contentId: string
  rating:    number
  title:     string
  body:      string
  spoilers:  boolean
  helpful:   number
  createdAt: string
}

/* ── API Response Types ───────────────────────────────────── */

export interface PaginatedResponse<T> {
  data:        T[]
  total:       number
  page:        number
  pageSize:    number
  hasNextPage: boolean
}

export interface ApiError {
  code:    string
  message: string
  details?: Record<string, unknown>
}

export type ApiResponse<T> =
  | { success: true;  data: T }
  | { success: false; error: ApiError }

/* ── Filter / Sort Types ──────────────────────────────────── */

export interface ContentFilters {
  category?:  CategoryId
  genres?:    string[]
  status?:    ContentStatus
  yearMin?:   number
  yearMax?:   number
  ratingMin?: number
  language?:  string
  query?:     string
}

export type SortOption =
  | 'rating_desc'
  | 'rating_asc'
  | 'year_desc'
  | 'year_asc'
  | 'title_asc'
  | 'title_desc'
  | 'popularity_desc'
  | 'newest'
