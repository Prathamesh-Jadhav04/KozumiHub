import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'KozumiHub — Discover What Moves You',
  description: 'A cinematic entertainment discovery platform for anime, movies, books, games, and podcasts.',
}

export default function HomePage() {
  const categories = ['Anime', 'Movies', 'Books', 'Games', 'Podcasts']

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8 py-24">

          {/* Stage badge */}
          <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-widest bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Stage 1.1 + 1.2 — Foundation & Design System
          </span>

          {/* Hero title */}
          <h1 className="font-display font-light tracking-tightest text-foreground"
              style={{ fontSize: 'clamp(3.5rem, 9vw, 7rem)', lineHeight: 0.95 }}>
            KozumiHub
          </h1>

          <p className="mx-auto max-w-xl text-lg font-light leading-relaxed text-muted-foreground">
            Cinematic entertainment discovery platform. Architecture and design system complete.
          </p>

          {/* Category pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <span key={cat} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground">
                {cat}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <Link
              href="/design-system"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-medium text-black transition-all hover:brightness-110"
            >
              View Design System →
            </Link>
            <Link
              href="/design-system"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-card"
            >
              Stage 1.3 Coming Soon
            </Link>
          </div>

          {/* Stats */}
          <div className="mx-auto grid max-w-lg grid-cols-3 gap-4 pt-8 border-t border-border">
            {[
              { label: 'Components', value: '40+' },
              { label: 'Design Tokens', value: '60+' },
              { label: 'Files', value: '28+' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <div className="font-display text-3xl font-light text-amber-400">{value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
