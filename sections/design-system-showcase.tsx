'use client'

import * as React from 'react'
import { useState } from 'react'
import { Search, Play, Bookmark, Star, Plus, ArrowRight, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * Design System Showcase — Stage 1.2
 * Living component documentation. Self-contained for easy rendering.
 */

/* ── Tokens (inline for showcase isolation) ─────────────────── */
const T = {
  surface2: 'bg-[hsl(220,12%,11%)]',
  surface3: 'bg-[hsl(220,11%,16%)]',
  primary:  '#e8a84a',
}

/* ── Section wrapper ─────────────────────────────────────────── */
function Section({ id, label, title, children, alt = false }: {
  id: string; label: string; title: string
  children: React.ReactNode; alt?: boolean
}) {
  return (
    <section id={id} className={cn('border-b border-border py-16', alt && 'bg-surface-2/30')}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">{label}</p>
          <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] font-light tracking-tight text-foreground">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}

/* ── Preview box ─────────────────────────────────────────────── */
function Preview({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="rounded-xl border border-border bg-surface-2/50 p-5 md:p-8">{children}</div>
    </div>
  )
}

/* ── Color swatch ────────────────────────────────────────────── */
function Swatch({ label, hsl, note }: { label: string; hsl: string; note?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="h-12 rounded-lg border border-border/50" style={{ background: `hsl(${hsl})` }} />
      <p className="text-xs font-medium text-foreground">{label}</p>
      <p className="font-mono text-[10px] text-muted-foreground">{note || hsl}</p>
    </div>
  )
}

/* ── Skeleton ────────────────────────────────────────────────── */
function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse-subtle rounded bg-surface-3', className)} />
}

export function DesignSystemShowcase() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchVal, setSearchVal] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLoad = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1800)
  }

  // Mock content for card preview
  const CARDS = [
    { title: 'Attack on Titan', cat: 'anime',   catColor: 'hsl(350,70%,60%)', year: 2013, rating: 9.0, bg: 'from-rose-950 to-surface-0' },
    { title: 'Oppenheimer',     cat: 'movies',  catColor: 'hsl(220,70%,62%)', year: 2023, rating: 8.5, bg: 'from-blue-950 to-surface-0' },
    { title: 'Frieren',         cat: 'anime',   catColor: 'hsl(350,70%,60%)', year: 2023, rating: 9.4, bg: 'from-rose-950 to-surface-0' },
    { title: 'Elden Ring',      cat: 'games',   catColor: 'hsl(270,65%,65%)', year: 2022, rating: 9.5, bg: 'from-violet-950 to-surface-0' },
    { title: 'Dune Part Two',   cat: 'movies',  catColor: 'hsl(220,70%,62%)', year: 2024, rating: 8.8, bg: 'from-blue-950 to-surface-0' },
  ]

  return (
    <div className="min-h-screen bg-background pt-[var(--nav-height)]">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-border bg-surface-1 py-20">
        <div
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
          style={{ width: 700, height: 350, background: 'radial-gradient(ellipse at top, hsl(38,80%,62%,0.1) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
            Stage 1.2 Complete
          </span>
          <h1
            className="mt-6 mb-4 font-display font-light tracking-tightest"
            style={{
              fontSize: 'clamp(3rem,8vw,6rem)', lineHeight: 0.95,
              background: 'linear-gradient(135deg, hsl(38,80%,80%), hsl(38,80%,52%))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}
          >
            Design System
          </h1>
          <p className="mx-auto max-w-md text-base font-light leading-relaxed text-muted-foreground">
            Every token, component, and interaction pattern — in one living reference.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {['Colors','Typography','Buttons','Badges','Cards','Inputs','Layouts','States'].map(s => (
              <a key={s} href={`#${s.toLowerCase()}`}
                className="rounded-full border border-border bg-surface-2 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-primary/40 hover:text-foreground">
                {s}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Colors ───────────────────────────────────────────── */}
      <Section id="colors" label="01 — Foundation" title="Color System">
        <div className="space-y-8">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Surface Scale</p>
            <div className="grid grid-cols-5 gap-3">
              {[
                { label:'Surface 0', hsl:'220,14%,5%',  note:'#0b0c0f — deepest black' },
                { label:'Surface 1', hsl:'220,13%,8%',  note:'#111318 — base bg' },
                { label:'Surface 2', hsl:'220,12%,11%', note:'#171920 — cards' },
                { label:'Surface 3', hsl:'220,11%,16%', note:'#20232b — elevated' },
                { label:'Surface 4', hsl:'220,10%,22%', note:'#30333d — borders' },
              ].map(s => <Swatch key={s.label} {...s} />)}
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Content Categories</p>
            <div className="grid grid-cols-5 gap-3">
              {[
                { label:'Anime',    hsl:'350,70%,60%', note:'Warm Rose' },
                { label:'Movies',   hsl:'220,70%,62%', note:'Cool Blue' },
                { label:'Books',    hsl:'145,50%,52%', note:'Forest Green' },
                { label:'Games',    hsl:'270,65%,65%', note:'Violet' },
                { label:'Podcasts', hsl:'25,75%,58%',  note:'Warm Orange' },
              ].map(s => <Swatch key={s.label} {...s} />)}
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Primary + Semantic</p>
            <div className="grid grid-cols-6 gap-3">
              {[
                { label:'Primary',     hsl:'38,80%,62%',  note:'#e8a84a — amber/gold' },
                { label:'Foreground',  hsl:'220,10%,92%', note:'Text primary' },
                { label:'Muted FG',    hsl:'220,8%,52%',  note:'Text secondary' },
                { label:'Border',      hsl:'220,10%,18%', note:'Dividers' },
                { label:'Destructive', hsl:'0,72%,51%',   note:'Errors' },
                { label:'Ring',        hsl:'38,80%,62%',  note:'Focus ring' },
              ].map(s => <Swatch key={s.label} {...s} />)}
            </div>
          </div>
        </div>
      </Section>

      {/* ── Typography ───────────────────────────────────────── */}
      <Section id="typography" label="02 — Typography" title="Type Hierarchy" alt>
        <div className="space-y-8">
          <Preview label="Display Scale — Cormorant Garamond Light">
            <div className="space-y-6">
              {[
                { size: 'clamp(3.5rem,9vw,6rem)', lh: 0.95, label: 'HeroTitle', text: 'Discover' },
                { size: 'clamp(2.5rem,5vw,3.5rem)', lh: 1.02, label: 'display-xl', text: 'Section Lead' },
                { size: 'clamp(2rem,4vw,3rem)', lh: 1.05, label: 'display-lg', text: 'Content Header' },
                { size: 'clamp(1.5rem,3vw,2.25rem)', lh: 1.1, label: 'display-md', text: 'Card Group Title' },
              ].map(({ size, lh, label, text }) => (
                <div key={label} className="flex items-baseline gap-4 border-b border-border/40 pb-4">
                  <span className="min-w-[110px] font-mono text-[10px] text-muted-foreground">{label}</span>
                  <span className="font-display font-light tracking-tight text-foreground" style={{ fontSize: size, lineHeight: lh }}>{text}</span>
                </div>
              ))}
            </div>
          </Preview>
          <Preview label="Body & Utility — DM Sans">
            <div className="space-y-4">
              {[
                { cls:'text-base leading-relaxed text-foreground',         label:'body',     text:'The stories that define us, the worlds that expand us.' },
                { cls:'text-lg font-light leading-relaxed text-muted-foreground', label:'subtitle', text:'Curated discovery across anime, movies, books, games, and podcasts.' },
                { cls:'text-sm text-muted-foreground',                     label:'caption',  text:'Updated today · 24 episodes · Studio MAPPA' },
                { cls:'text-xs text-muted-foreground',                     label:'meta',     text:'2024 · TV · 24 eps · Completed' },
                { cls:'text-xs font-semibold uppercase tracking-widest text-muted-foreground', label:'label', text:'Trending This Week' },
                { cls:'text-xs font-medium uppercase tracking-[0.2em] text-amber-400', label:'overline', text:'Stage 1.2 · Design System' },
              ].map(({ cls, label, text }) => (
                <div key={label} className="grid grid-cols-[120px_1fr] items-baseline gap-4 border-b border-border/30 pb-3">
                  <span className="font-mono text-[10px] text-muted-foreground/60">{label}</span>
                  <span className={cn('font-body', cls)}>{text}</span>
                </div>
              ))}
            </div>
          </Preview>
        </div>
      </Section>

      {/* ── Buttons ──────────────────────────────────────────── */}
      <Section id="buttons" label="03 — Buttons" title="Button System">
        <div className="space-y-6">
          <Preview label="Variants — CVA powered">
            <div className="flex flex-wrap gap-3">
              {[
                { label:'Primary',     cls:'bg-primary text-primary-foreground hover:brightness-110 shadow-sm shadow-primary/20' },
                { label:'Secondary',   cls:'bg-surface-3 text-foreground border border-border hover:bg-surface-4' },
                { label:'Ghost',       cls:'text-muted-foreground hover:bg-surface-3 hover:text-foreground' },
                { label:'Outline',     cls:'border border-border text-foreground hover:bg-surface-3 hover:border-primary/40' },
                { label:'Gradient',    cls:'text-black border-0', style:{ background:'linear-gradient(135deg,hsl(38,80%,70%),hsl(38,80%,55%))' } },
                { label:'Destructive', cls:'bg-destructive text-destructive-foreground hover:opacity-90' },
              ].map(({ label, cls, style }) => (
                <button key={label} className={cn('inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium transition-all duration-200 active:scale-[0.98]', cls)} style={style}>
                  {label}
                </button>
              ))}
            </div>
          </Preview>
          <Preview label="With Icons + Sizes">
            <div className="flex flex-wrap items-center gap-3">
              <button className="inline-flex h-7 items-center gap-1.5 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground transition-all hover:brightness-110">
                <Play className="h-3 w-3 fill-current" /> XS
              </button>
              <button className="inline-flex h-8 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-all hover:brightness-110">
                <Play className="h-3.5 w-3.5 fill-current" /> Small
              </button>
              <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:brightness-110">
                <Play className="h-4 w-4 fill-current" /> Watch Now
              </button>
              <button className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-base font-medium text-primary-foreground transition-all hover:brightness-110">
                <Sparkles className="h-4 w-4" /> AI Discover — Large
              </button>
            </div>
          </Preview>
          <Preview label="States — Loading, Disabled">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleLoad}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-50"
                disabled={loading}
              >
                {loading ? (
                  <><span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />Adding…</>
                ) : (
                  <><Plus className="h-4 w-4" />Add to List</>
                )}
              </button>
              <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground opacity-40 cursor-not-allowed" disabled>
                Disabled
              </button>
              <button className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-foreground opacity-40 cursor-not-allowed" disabled>
                Unavailable
              </button>
            </div>
          </Preview>
        </div>
      </Section>

      {/* ── Badges ───────────────────────────────────────────── */}
      <Section id="badges" label="04 — Badges" title="Badge & Tag System" alt>
        <div className="space-y-6">
          <Preview label="Category Chips">
            <div className="flex flex-wrap gap-2">
              {[
                { label:'Anime',    hsl:'350,70%,60%', icon:'✦' },
                { label:'Movies',   hsl:'220,70%,62%', icon:'◈' },
                { label:'Books',    hsl:'145,50%,52%', icon:'◻' },
                { label:'Games',    hsl:'270,65%,65%', icon:'◇' },
                { label:'Podcasts', hsl:'25,75%,58%',  icon:'◎' },
              ].map(({ label, hsl, icon }) => (
                <span key={label}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                  style={{ background:`hsl(${hsl},0.15)`, border:`1px solid hsl(${hsl},0.3)`, color:`hsl(${hsl})`,
                           backgroundColor:`color-mix(in srgb, hsl(${hsl}) 15%, transparent)`,
                           borderColor:`color-mix(in srgb, hsl(${hsl}) 30%, transparent)` }}>
                  {icon} {label}
                </span>
              ))}
            </div>
          </Preview>
          <Preview label="Rating Badges">
            <div className="flex flex-wrap items-center gap-3">
              {[9.5, 8.7, 7.3, 5.8].map(r => (
                <span key={r} className="inline-flex items-center gap-1 rounded-full bg-surface-3 px-2.5 py-1 text-sm font-semibold text-foreground border border-border">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {r}
                </span>
              ))}
            </div>
          </Preview>
          <Preview label="Status Badges">
            <div className="flex flex-wrap gap-2">
              {[
                { label:'Ongoing',   color:'hsl(145,50%,52%)' },
                { label:'Completed', color:'hsl(220,70%,62%)' },
                { label:'Hiatus',    color:'hsl(38,80%,62%)'  },
                { label:'Upcoming',  color:'hsl(270,65%,65%)' },
                { label:'Cancelled', color:'hsl(0,72%,51%)'   },
              ].map(({ label, color }) => (
                <span key={label} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
                  style={{ background:`${color}18`, border:`1px solid ${color}35`, color }}>
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
                  {label}
                </span>
              ))}
            </div>
          </Preview>
          <Preview label="Genre Tags + Filter Chips (Interactive)">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {['Action','Drama','Fantasy','Sci-Fi','Romance','Horror','Comedy','Mystery','Thriller'].map(g => (
                  <span key={g} className="rounded-md border border-border bg-surface-3 px-2 py-0.5 text-xs text-muted-foreground hover:border-primary/30 hover:text-foreground transition-colors cursor-pointer">
                    {g}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {['All','Trending','New Releases','Top Rated','Completed','Ongoing'].map(f => (
                  <button key={f}
                    onClick={() => setActiveFilter(f)}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200',
                      activeFilter === f
                        ? 'bg-primary text-primary-foreground scale-105'
                        : 'bg-surface-3 text-muted-foreground hover:text-foreground'
                    )}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </Preview>
        </div>
      </Section>

      {/* ── Cards ────────────────────────────────────────────── */}
      <Section id="cards" label="05 — Cards" title="Card System">
        <div className="space-y-8">
          <Preview label="MediaCard Grid — Poster ratio, hover reveals">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {CARDS.map((c, i) => (
                <div key={i} className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-card-hover">
                  <div className={cn('relative aspect-[2/3] overflow-hidden bg-gradient-to-br', c.bg)}>
                    <div className="absolute inset-0 flex items-end justify-start p-3 bg-gradient-to-t from-surface-0/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Play className="h-3 w-3 fill-current" />
                      </span>
                    </div>
                    <div className="absolute right-2 top-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/80 px-2 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {c.rating}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5 p-3">
                    <p className="font-display text-sm font-medium leading-tight text-foreground line-clamp-2">{c.title}</p>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full px-2 py-0.5 text-[10px] font-medium" style={{ background:`${c.catColor}20`, color: c.catColor }}>
                        {c.cat}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{c.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Preview>

          <Preview label="HorizontalCard — Ranked list layout">
            <div className="space-y-2">
              {CARDS.slice(0, 3).map((c, i) => (
                <div key={i} className="group flex items-center gap-4 rounded-xl border border-border bg-card p-3 transition-all duration-200 hover:bg-surface-3 hover:border-border/60">
                  <span className="w-6 text-center font-mono text-xs font-semibold text-muted-foreground/50">{String(i+1).padStart(2,'0')}</span>
                  <div className={cn('h-16 w-12 shrink-0 rounded-lg bg-gradient-to-br', c.bg)} />
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <p className="font-display text-base font-medium leading-tight text-foreground transition-colors group-hover:text-primary">{c.title}</p>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full px-2 py-0.5 text-[10px]" style={{ background:`${c.catColor}20`, color:c.catColor }}>{c.cat}</span>
                      <span className="text-[10px] text-muted-foreground">{c.year}</span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-surface-3 px-2 py-0.5 text-xs font-semibold text-foreground border border-border">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {c.rating}
                  </span>
                </div>
              ))}
            </div>
          </Preview>
        </div>
      </Section>

      {/* ── Inputs ───────────────────────────────────────────── */}
      <Section id="inputs" label="06 — Inputs" title="Input & Search System" alt>
        <div className="space-y-6">
          <Preview label="InputField Variants">
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { label:'Default', ph:'Enter your username…' },
                { label:'With Icon', ph:'Search anything…', icon:true },
                { label:'Error State', ph:'Enter email…', error:'Please enter a valid email' },
                { label:'Disabled', ph:'Read only value', disabled:true },
              ].map(({ label, ph, icon, error, disabled }) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-foreground">{label}</label>
                  <div className={cn(
                    'flex items-center gap-2 rounded-lg border bg-surface-2 px-3 py-2.5 transition-all duration-200',
                    error ? 'border-destructive/50 focus-within:border-destructive' : 'border-border focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20',
                    disabled && 'opacity-50 cursor-not-allowed'
                  )}>
                    {icon && <Search className="h-4 w-4 shrink-0 text-muted-foreground" />}
                    <input
                      className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/60 outline-none disabled:cursor-not-allowed"
                      placeholder={ph}
                      disabled={disabled}
                    />
                  </div>
                  {error && <p className="text-xs text-destructive">{error}</p>}
                </div>
              ))}
            </div>
          </Preview>
          <Preview label="SearchBar — With suggestions">
            <div className="max-w-md space-y-3">
              <div className="relative">
                <div className="flex items-center gap-2 rounded-xl border border-border bg-surface-2 px-4 py-3 transition-all duration-200 focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/15">
                  <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <input
                    value={searchVal}
                    onChange={e => setSearchVal(e.target.value)}
                    className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 outline-none"
                    placeholder="Search anime, movies, books…"
                  />
                  {searchVal && (
                    <button onClick={() => setSearchVal('')} className="text-muted-foreground hover:text-foreground transition-colors">
                      <span className="text-xs">✕</span>
                    </button>
                  )}
                </div>
                {searchVal && (
                  <div className="absolute left-0 right-0 top-full mt-1 rounded-xl border border-border bg-card p-1.5 shadow-elevated z-50">
                    {['Attack on Titan','Anime Movie','Amazing Stories'].filter(s => s.toLowerCase().includes(searchVal.toLowerCase())).map(s => (
                      <div key={s} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-foreground hover:bg-surface-3 cursor-pointer transition-colors">
                        <Search className="h-3.5 w-3.5 text-muted-foreground" /> {s}
                      </div>
                    ))}
                    <div className="border-t border-border mt-1 pt-1 px-3 py-2 text-xs text-muted-foreground">
                      Search for &quot;{searchVal}&quot; across all categories →
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Preview>
        </div>
      </Section>

      {/* ── Layouts ──────────────────────────────────────────── */}
      <Section id="layouts" label="07 — Layouts" title="Layout System">
        <div className="space-y-6">
          <Preview label="GridLayout — Responsive, configurable columns">
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="flex h-16 items-center justify-center rounded-lg border border-border bg-surface-3 text-xs text-muted-foreground">
                  Col {i + 1}
                </div>
              ))}
            </div>
          </Preview>
          <Preview label="BentoGrid — Editorial asymmetric grid">
            <div className="grid auto-rows-[100px] grid-cols-4 gap-3">
              <div className="col-span-2 row-span-2 rounded-xl border border-primary/20 bg-primary/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">Featured · 2×2</p>
                <p className="text-xs text-muted-foreground">Large feature cell for hero content or spotlight sections</p>
              </div>
              <div className="rounded-xl border border-border bg-surface-3 p-3 flex items-end"><p className="text-xs text-muted-foreground">1×1</p></div>
              <div className="rounded-xl border border-border bg-surface-2 p-3 flex items-end"><p className="text-xs text-muted-foreground">1×1</p></div>
              <div className="col-span-2 rounded-xl border border-border bg-surface-3 p-3 flex items-center"><p className="text-xs text-muted-foreground">2×1 wide</p></div>
              <div className="col-span-3 rounded-xl border border-border bg-surface-2 p-3 flex items-end"><p className="text-xs text-muted-foreground">3×1 wide banner</p></div>
              <div className="rounded-xl border border-border bg-surface-3 p-3 flex items-end"><p className="text-xs text-muted-foreground">1×1</p></div>
            </div>
          </Preview>
        </div>
      </Section>

      {/* ── States ───────────────────────────────────────────── */}
      <Section id="states" label="08 — States" title="Loading & Empty States" alt>
        <div className="space-y-6">
          <Preview label="Skeleton Loaders — Shimmer animation">
            <div className="grid grid-cols-4 gap-4">
              {[0,1,2,3].map(i => (
                <div key={i} className="flex flex-col gap-2.5">
                  <div className="h-40 animate-pulse rounded-lg bg-surface-3" />
                  <div className="h-3.5 w-4/5 animate-pulse rounded bg-surface-3" />
                  <div className="h-3 w-3/5 animate-pulse rounded bg-surface-3" />
                  <div className="flex gap-2">
                    <div className="h-5 w-14 animate-pulse rounded-full bg-surface-3" />
                    <div className="h-5 w-10 animate-pulse rounded-full bg-surface-3" />
                  </div>
                </div>
              ))}
            </div>
          </Preview>
          <div className="grid gap-6 md:grid-cols-3">
            <Preview label="Empty State">
              <div className="flex flex-col items-center gap-4 py-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface-3">
                  <Sparkles className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-lg font-medium text-foreground">Nothing here yet</p>
                  <p className="text-sm text-muted-foreground">Add content to your watchlist to see it here.</p>
                </div>
                <button className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:brightness-110 transition-all">
                  Browse content
                </button>
              </div>
            </Preview>
            <Preview label="Glass Panel">
              <div className="relative overflow-hidden rounded-xl p-4 bg-gradient-to-br from-surface-3 to-surface-2">
                <div className="absolute inset-0 bg-[rgba(255,255,255,0.03)] backdrop-blur-md border border-[rgba(255,255,255,0.06)] rounded-xl" />
                <div className="relative space-y-2">
                  <p className="text-sm font-semibold text-foreground">GlassPanel</p>
                  <p className="text-xs text-muted-foreground">backdrop-blur-md · subtle border · elevated shadow</p>
                </div>
              </div>
            </Preview>
            <Preview label="Error State">
              <div className="flex flex-col items-center gap-4 py-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/10">
                  <span className="text-2xl">⚠</span>
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-lg font-medium text-foreground">Failed to load</p>
                  <p className="text-sm text-muted-foreground">Couldn&apos;t fetch content. Try again.</p>
                </div>
                <button className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-transparent px-4 text-sm font-medium text-foreground hover:bg-surface-3 transition-all">
                  Retry
                </button>
              </div>
            </Preview>
          </div>
        </div>
      </Section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="border-t border-border bg-surface-1 py-20">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">Ready for Stage 1.3</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-light leading-tight tracking-tight text-foreground mb-4">
            Foundation complete.<br />
            <span style={{ background:'linear-gradient(135deg,hsl(38,80%,80%),hsl(38,80%,52%))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
              Next: Discovery Engine.
            </span>
          </h2>
          <p className="text-base font-light text-muted-foreground mb-8 max-w-md mx-auto">
            Stage 1.3 brings the cinematic hero section, content discovery feeds, and infinite scroll.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-medium text-black transition-all hover:brightness-110"
              style={{ background:'linear-gradient(135deg,hsl(38,80%,70%),hsl(38,80%,55%))' }}>
              Begin Stage 1.3 <ArrowRight className="h-4 w-4" />
            </button>
            <button className="inline-flex h-11 items-center gap-2 rounded-lg border border-border bg-transparent px-5 text-sm font-medium text-foreground hover:bg-surface-3 transition-all">
              <Search className="h-4 w-4" /> Explore Components
            </button>
          </div>
        </div>
      </section>

    </div>
  )
}
