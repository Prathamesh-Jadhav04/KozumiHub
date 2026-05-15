/**
 * Site Constants
 *
 * Central source of truth for site-wide configuration.
 * Update here to reflect changes across the entire app.
 */

/* ── Site Config ──────────────────────────────────────────── */

export const SITE_CONFIG = {
  name: 'KozumiHub',
  tagline: 'Discover What Moves You',
  description:
    'A cinematic entertainment discovery platform for anime, movies, books, games, and podcasts.',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'https://kozumihub.app',
  ogImage: '/og-image.jpg',
  links: {
    twitter: 'https://twitter.com/kozumihubapp',
    discord: 'https://discord.gg/kozumihub',
    instagram: 'https://instagram.com/kozumihubapp',
    github: 'https://github.com/kozumihubapp',
  },
} as const

/* ── Navigation Links ─────────────────────────────────────── */

export const NAV_LINKS = [
  { href: '/discover',  label: 'Discover' },
  { href: '/anime',     label: 'Anime' },
  { href: '/movies',    label: 'Movies' },
  { href: '/books',     label: 'Books' },
  { href: '/games',     label: 'Games' },
  { href: '/podcasts',  label: 'Podcasts' },
] as const

/* ── Content Categories ───────────────────────────────────── */

export const CATEGORIES = [
  {
    id:          'anime',
    label:       'Anime & Manga',
    href:        '/anime',
    description: 'Japanese animation and manga from all genres and eras.',
    color:       'var(--category-anime)',
    icon:        'Sparkles',
  },
  {
    id:          'movies',
    label:       'Movies & TV',
    href:        '/movies',
    description: 'Films, series, documentaries, and short films worldwide.',
    color:       'var(--category-movies)',
    icon:        'Film',
  },
  {
    id:          'books',
    label:       'Books & Novels',
    href:        '/books',
    description: 'Fiction, non-fiction, manga, light novels, and graphic novels.',
    color:       'var(--category-books)',
    icon:        'BookOpen',
  },
  {
    id:          'games',
    label:       'Games',
    href:        '/games',
    description: 'Video games, board games, indie gems, and mobile titles.',
    color:       'var(--category-games)',
    icon:        'Gamepad2',
  },
  {
    id:          'podcasts',
    label:       'Podcasts',
    href:        '/podcasts',
    description: 'Deep dives, storytelling, conversations, and audio fiction.',
    color:       'var(--category-podcasts)',
    icon:        'Mic2',
  },
] as const

export type CategoryId = (typeof CATEGORIES)[number]['id']

/* ── Footer Links ─────────────────────────────────────────── */

export const FOOTER_LINKS = [
  {
    heading: 'Discover',
    links: [
      { href: '/discover',      label: 'Browse All' },
      { href: '/trending',      label: 'Trending' },
      { href: '/new-releases',  label: 'New Releases' },
      { href: '/collections',   label: 'Collections' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about',    label: 'About' },
      { href: '/blog',     label: 'Blog' },
      { href: '/careers',  label: 'Careers' },
      { href: '/press',    label: 'Press' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { href: '/help',       label: 'Help Center' },
      { href: '/feedback',   label: 'Feedback' },
      { href: '/api',        label: 'API' },
      { href: '/status',     label: 'Status' },
    ],
  },
] as const

/* ── Route Constants ──────────────────────────────────────── */

export const ROUTES = {
  home:       '/',
  discover:   '/discover',
  anime:      '/anime',
  movies:     '/movies',
  books:      '/books',
  games:      '/games',
  podcasts:   '/podcasts',
  trending:   '/trending',
  search:     '/search',
  profile:    '/profile',
  settings:   '/settings',
  signin:     '/signin',
  signup:     '/signup',
} as const

/* ── Pagination ───────────────────────────────────────────── */

export const PAGINATION = {
  defaultPageSize:  24,
  maxPageSize:      100,
  defaultPage:      1,
} as const
