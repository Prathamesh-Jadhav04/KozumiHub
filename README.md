# KozumiHub

> **Discover What Moves You** — A cinematic entertainment discovery platform.

A premium platform for discovering anime, movies, books, games, and podcasts — built with a scalable, startup-grade foundation.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS + CSS custom properties |
| Animation | Framer Motion |
| UI Primitives | Shadcn UI + Radix UI |
| Icons | Lucide React |
| State (Client) | Zustand + persist middleware |
| State (Server) | TanStack Query v5 |
| Fonts | Cormorant Garamond (display) + DM Sans (body) |
| Linting | ESLint + @typescript-eslint |
| Formatting | Prettier + prettier-plugin-tailwindcss |

---

## Project Structure

```
kozumihub/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (fonts, metadata, providers)
│   ├── page.tsx            # Homepage
│   └── (routes)/           # Future route groups
│
├── components/
│   ├── layout/             # Navbar, Footer, PageWrapper
│   ├── motion/             # Framer Motion wrappers + re-exports
│   ├── shared/             # Shared UI components (buttons, cards)
│   └── ui/                 # Shadcn UI components
│
├── sections/               # Full-width page sections (Hero, Discovery, etc.)
│
├── hooks/                  # Custom React hooks
│   ├── index.ts            # useMediaQuery, useScrollPosition, etc.
│
├── lib/
│   ├── utils.ts            # cn(), formatters, string utils
│   └── stores.ts           # Zustand stores (UI + preferences)
│
├── services/
│   ├── api-client.ts       # Base HTTP client
│   └── content.service.ts  # Content data fetching + React Query hooks
│
├── types/
│   ├── content.ts          # All content domain types
│   └── index.ts            # Barrel exports
│
├── constants/
│   ├── site.ts             # Nav links, categories, routes, site config
│   └── animations.ts       # Framer Motion variants + transition presets
│
├── config/
│   └── app.ts              # Environment variable access (type-safe)
│
├── providers/
│   ├── root-providers.tsx  # QueryClient + ThemeProvider wrapper
│   └── theme-provider.tsx  # Dark/light theme management
│
├── styles/
│   └── globals.css         # Design tokens, Tailwind layers, utilities
│
└── data/                   # Static/mock data (Stage 1 only)
```

---

## Design System

### Color Tokens

All colors are defined as HSL CSS custom properties in `styles/globals.css`:

| Token | Value | Usage |
|-------|-------|-------|
| `--surface-0` | `220 14% 5%` | Deepest black (body bg) |
| `--surface-1` | `220 13% 8%` | Base background |
| `--surface-2` | `220 12% 11%` | Card backgrounds |
| `--surface-3` | `220 11% 16%` | Elevated elements |
| `--surface-4` | `220 10% 22%` | Borders, dividers |
| `--primary` | `38 80% 62%` | Warm amber/gold accent |

### Typography

| Font | Role | Variable |
|------|------|----------|
| Cormorant Garamond | Display/headings | `--font-display` |
| DM Sans | Body text | `--font-body` |
| JetBrains Mono | Code | `--font-mono` |

### Content Categories

Each category has a dedicated brand color:

| Category | Color |
|----------|-------|
| Anime | Warm rose `hsl(350 70% 60%)` |
| Movies | Cool blue `hsl(220 70% 62%)` |
| Books | Forest green `hsl(145 50% 52%)` |
| Games | Violet `hsl(270 65% 65%)` |
| Podcasts | Warm orange `hsl(25 75% 58%)` |

---

## Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev

# Type checking
npm run type-check

# Lint
npm run lint

# Format
npm run format
```

---

## Roadmap

| Stage | Focus |
|-------|-------|
| **1.1** ✅ | Foundation — architecture, design system, types |
| **1.2** | Cinematic hero + navbar with scroll animations |
| **1.3** | Discovery feeds, content rows, search overlay |
| **1.4** | Category pages, filters, infinite scroll |
| **2.0** | Authentication, user profiles, lists |
| **3.0** | External API integrations (TMDB, MAL, IGDB) |
| **4.0** | AI recommendation engine |
| **5.0** | Social features, reviews, community |

---

## Architecture Decisions

**Why Cormorant Garamond?** The editorial serif brings cinematic weight to headings without feeling like a gaming site. Pairs with DM Sans's clean readability for body text.

**Why warm amber primary?** Avoids the tired blue SaaS look. Amber feels premium, cinematic (think award show aesthetics), and works beautifully against dark surfaces.

**Why Zustand over Context?** Simpler mental model, better DevTools, no Provider hell. The persist middleware handles localStorage sync automatically.

**Why React Query for server state?** Separating server state (content data) from UI state (Zustand) is a clean architectural boundary. React Query's caching + stale-while-revalidate pattern is perfect for entertainment content that updates infrequently.

**Why CSS custom properties for colors?** Runtime theme switching without JS. The light theme can be applied by adding a class — no flash of unstyled content, no hydration mismatch.
