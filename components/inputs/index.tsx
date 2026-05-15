'use client'

import * as React from 'react'
import { Search, X, Loader2, SlidersHorizontal, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Input & Search System
   Cinematic search experience with AI-ready architecture
   ───────────────────────────────────────────────────────────── */

/* ── Input Field ──────────────────────────────────────────────── */

const inputVariants = cva(
  [
    'flex w-full rounded-lg bg-surface-2 text-foreground',
    'border border-border',
    'font-body text-sm placeholder:text-muted-foreground/60',
    'transition-all duration-200 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
    'focus-visible:border-primary/50 focus-visible:bg-surface-3',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'file:border-0 file:bg-transparent file:text-sm file:font-medium',
  ].join(' '),
  {
    variants: {
      size: {
        sm: 'h-8  px-3 py-1.5 text-xs',
        md: 'h-10 px-3 py-2',
        lg: 'h-11 px-4 py-2.5',
        xl: 'h-12 px-4 py-3 text-base',
      },
      state: {
        default: '',
        error:   'border-destructive/60 focus-visible:ring-destructive/40',
        success: 'border-emerald-500/50 focus-visible:ring-emerald-500/30',
      },
    },
    defaultVariants: { size: 'md', state: 'default' },
  }
)

export interface InputFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string
  hint?: string
  error?: string
  leftIcon?: React.ReactNode
  rightElement?: React.ReactNode
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    { className, size, state, label, hint, error, leftIcon, rightElement, id, ...props },
    ref
  ) => {
    const inputId = id ?? React.useId()
    const hintId  = `${inputId}-hint`
    const errorId = `${inputId}-error`
    const resolvedState = error ? 'error' : state

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-medium text-foreground/80"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span
              className="absolute left-3 flex items-center text-muted-foreground"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            aria-describedby={error ? errorId : hint ? hintId : undefined}
            aria-invalid={!!error}
            className={cn(
              inputVariants({ size, state: resolvedState }),
              leftIcon && 'pl-9',
              rightElement && 'pr-10',
              className
            )}
            {...props}
          />

          {rightElement && (
            <span className="absolute right-3 flex items-center">
              {rightElement}
            </span>
          )}
        </div>

        {hint && !error && (
          <p id={hintId} className="text-xs text-muted-foreground">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
      </div>
    )
  }
)
InputField.displayName = 'InputField'

/* ── Search Bar ───────────────────────────────────────────────── */

export interface SearchBarProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  onClear?: () => void
  onFilter?: () => void
  showFilter?: boolean
  value?: string
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  (
    {
      className,
      size = 'lg',
      loading,
      onClear,
      onFilter,
      showFilter = false,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const hasValue = value !== undefined ? value.length > 0 : false

    const heightMap = { sm: 'h-9', md: 'h-10', lg: 'h-12', xl: 'h-14' }
    const textMap   = { sm: 'text-sm', md: 'text-sm', lg: 'text-base', xl: 'text-lg' }
    const iconMap   = { sm: 'h-3.5 w-3.5', md: 'h-4 w-4', lg: 'h-4 w-4', xl: 'h-5 w-5' }

    return (
      <div
        className={cn(
          'group relative flex items-center overflow-hidden',
          'rounded-xl bg-surface-2 border border-border',
          'transition-all duration-200',
          'focus-within:border-primary/50 focus-within:bg-surface-3',
          'focus-within:ring-2 focus-within:ring-ring/20',
          heightMap[size],
          className
        )}
      >
        {/* Search icon */}
        <div className="flex shrink-0 items-center pl-4 text-muted-foreground">
          {loading ? (
            <Loader2 className={cn(iconMap[size], 'animate-spin')} aria-hidden="true" />
          ) : (
            <Search className={iconMap[size]} aria-hidden="true" />
          )}
        </div>

        {/* Input */}
        <input
          ref={ref}
          type="search"
          role="searchbox"
          value={value}
          onChange={onChange}
          className={cn(
            'flex-1 bg-transparent px-3 text-foreground',
            'placeholder:text-muted-foreground/50',
            'focus:outline-none',
            textMap[size],
          )}
          {...props}
        />

        {/* Clear button */}
        {hasValue && onClear && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className={cn(
              'flex shrink-0 items-center justify-center rounded-full',
              'mr-1 h-6 w-6 text-muted-foreground',
              'transition-colors hover:bg-surface-4 hover:text-foreground',
            )}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Filter button */}
        {showFilter && onFilter && (
          <>
            <div className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
            <button
              type="button"
              onClick={onFilter}
              aria-label="Open filters"
              className={cn(
                'flex shrink-0 items-center justify-center rounded-lg mr-2',
                'h-8 w-8 text-muted-foreground',
                'transition-colors hover:bg-surface-4 hover:text-foreground',
              )}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    )
  }
)
SearchBar.displayName = 'SearchBar'

/* ── Search Suggestion ────────────────────────────────────────── */

export interface SearchSuggestion {
  id: string
  label: string
  sublabel?: string
  category?: string
  type: 'content' | 'genre' | 'person' | 'recent' | 'trending'
  href: string
}

interface SearchSuggestionItemProps {
  suggestion: SearchSuggestion
  onSelect?: (suggestion: SearchSuggestion) => void
  highlighted?: boolean
}

function SearchSuggestionItem({ suggestion, onSelect, highlighted }: SearchSuggestionItemProps) {
  const iconMap = {
    content:  <Search className="h-3.5 w-3.5" />,
    genre:    <span className="text-[10px] font-semibold uppercase">#</span>,
    person:   <span className="h-5 w-5 rounded-full bg-surface-4 text-[10px] flex items-center justify-center">P</span>,
    recent:   <Search className="h-3.5 w-3.5 opacity-50" />,
    trending: <span className="text-primary text-[10px]">↑</span>,
  }

  return (
    <button
      role="option"
      aria-selected={highlighted}
      onClick={() => onSelect?.(suggestion)}
      className={cn(
        'flex w-full items-center gap-3 rounded-lg px-3 py-2.5',
        'text-left transition-colors duration-100',
        highlighted ? 'bg-surface-3 text-foreground' : 'text-muted-foreground hover:bg-surface-2 hover:text-foreground',
      )}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-surface-3 text-muted-foreground">
        {iconMap[suggestion.type]}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-medium text-foreground">
          {suggestion.label}
        </span>
        {suggestion.sublabel && (
          <span className="truncate text-xs text-muted-foreground">
            {suggestion.sublabel}
          </span>
        )}
      </div>
      {suggestion.category && (
        <span className="shrink-0 rounded-full bg-surface-3 px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
          {suggestion.category}
        </span>
      )}
      <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-40" aria-hidden="true" />
    </button>
  )
}

/* ── Search Overlay / Panel ───────────────────────────────────── */

export interface SearchOverlayProps {
  open: boolean
  onClose: () => void
  suggestions?: SearchSuggestion[]
  recentSearches?: string[]
  loading?: boolean
  query?: string
  onQueryChange?: (q: string) => void
  onSelect?: (suggestion: SearchSuggestion) => void
}

function SearchOverlay({
  open,
  onClose,
  suggestions = [],
  recentSearches = [],
  loading,
  query = '',
  onQueryChange,
  onSelect,
}: SearchOverlayProps) {
  const inputRef = React.useRef<HTMLInputElement>(null)

  // Focus input when opened
  React.useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  // Close on Escape
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-overlay bg-surface-0/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-label="Search"
        aria-modal="true"
        className={cn(
          'fixed left-1/2 top-[10vh] z-modal -translate-x-1/2',
          'w-full max-w-xl px-4',
          'animate-scale-in',
        )}
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-surface-1 shadow-cinematic">
          {/* Search input */}
          <div className="border-b border-border p-2">
            <SearchBar
              ref={inputRef}
              size="lg"
              value={query}
              onChange={(e) => onQueryChange?.(e.target.value)}
              onClear={() => onQueryChange?.('')}
              loading={loading}
              placeholder="Search anime, movies, books, games…"
              className="rounded-xl border-0 bg-transparent focus-within:ring-0"
            />
          </div>

          {/* Suggestions */}
          <div
            role="listbox"
            aria-label="Search suggestions"
            className="max-h-[60vh] overflow-y-auto p-2 scrollbar-thin"
          >
            {/* Recent searches */}
            {!query && recentSearches.length > 0 && (
              <div className="mb-2">
                <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                  Recent
                </p>
                {recentSearches.map((s, i) => (
                  <SearchSuggestionItem
                    key={i}
                    suggestion={{ id: s, label: s, type: 'recent', href: `/search?q=${s}` }}
                    onSelect={onSelect}
                  />
                ))}
              </div>
            )}

            {/* Live suggestions */}
            {suggestions.length > 0 && (
              <div>
                {query && (
                  <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                    Results
                  </p>
                )}
                {suggestions.map((s) => (
                  <SearchSuggestionItem key={s.id} suggestion={s} onSelect={onSelect} />
                ))}
              </div>
            )}

            {/* Empty */}
            {query && !loading && suggestions.length === 0 && (
              <div className="py-10 text-center">
                <p className="text-sm text-muted-foreground">
                  No results for <span className="text-foreground">"{query}"</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground/60">
                  Try a different title, genre, or person
                </p>
              </div>
            )}
          </div>

          {/* Footer hint */}
          <div className="flex items-center justify-between border-t border-border px-4 py-2">
            <span className="text-[10px] text-muted-foreground/50">
              Press{' '}
              <kbd className="rounded border border-border bg-surface-3 px-1 py-0.5 font-mono text-[10px]">
                esc
              </kbd>{' '}
              to close
            </span>
            <span className="text-[10px] text-muted-foreground/50">
              Powered by KozumiHub Search
            </span>
          </div>
        </div>
      </div>
    </>
  )
}

export { InputField, SearchBar, SearchOverlay, SearchSuggestionItem, inputVariants }
