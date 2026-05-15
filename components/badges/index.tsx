import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { Star, Circle } from 'lucide-react'
import type { CategoryId, ContentStatus } from '@/types/content'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Badge & Tag System
   Contextual labels for content metadata
   ───────────────────────────────────────────────────────────── */

/* ── Base Badge ───────────────────────────────────────────────── */

const badgeVariants = cva(
  [
    'inline-flex items-center gap-1.5 rounded-full',
    'font-body font-medium leading-none',
    'transition-colors duration-150',
    'select-none whitespace-nowrap',
  ].join(' '),
  {
    variants: {
      variant: {
        default:     'bg-surface-3 text-foreground border border-border',
        primary:     'bg-primary/15 text-primary border border-primary/25',
        secondary:   'bg-surface-3 text-muted-foreground border border-border',
        outline:     'bg-transparent text-foreground border border-border',
        ghost:       'bg-transparent text-muted-foreground',
        filled:      'bg-surface-4 text-foreground',
        // Semantic
        success:     'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25',
        warning:     'bg-amber-500/15 text-amber-400 border border-amber-500/25',
        destructive: 'bg-red-500/15 text-red-400 border border-red-500/25',
        info:        'bg-blue-500/15 text-blue-400 border border-blue-500/25',
      },
      size: {
        xs: 'px-2 py-0.5 text-[10px]',
        sm: 'px-2.5 py-1 text-xs',
        md: 'px-3 py-1 text-xs',
        lg: 'px-3.5 py-1.5 text-sm',
      },
      uppercase: {
        true:  'uppercase tracking-wider',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'sm',
      uppercase: false,
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, uppercase, dot, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant, size, uppercase }), className)}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full bg-current',
            variant === 'success'     && 'bg-emerald-400',
            variant === 'warning'     && 'bg-amber-400',
            variant === 'destructive' && 'bg-red-400',
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  )
)
Badge.displayName = 'Badge'

/* ── Genre Tag ────────────────────────────────────────────────── */

export interface GenreTagProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  genre: string
  selected?: boolean
  interactive?: boolean
}

const GenreTag = React.forwardRef<HTMLButtonElement, GenreTagProps>(
  ({ className, genre, selected = false, interactive = false, onClick, ...props }, ref) => {
    const Tag = interactive ? 'button' : ('span' as React.ElementType)

    return (
      <Tag
        ref={interactive ? ref : undefined}
        onClick={interactive ? onClick : undefined}
        className={cn(
          'inline-flex items-center rounded-full px-2.5 py-1',
          'text-xs font-medium leading-none',
          'border transition-all duration-150',
          selected
            ? 'bg-primary/20 text-primary border-primary/40 shadow-sm shadow-primary/10'
            : 'bg-surface-2 text-muted-foreground border-border hover:border-border/60 hover:text-foreground hover:bg-surface-3',
          interactive && 'cursor-pointer select-none',
          className
        )}
        {...(interactive ? props : {})}
      >
        {genre}
      </Tag>
    )
  }
)
GenreTag.displayName = 'GenreTag'

/* ── Rating Badge ─────────────────────────────────────────────── */

export interface RatingBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  rating: number
  max?: number
  showIcon?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const ratingColor = (rating: number): string => {
  if (rating >= 8.5) return 'text-amber-400 bg-amber-400/15 border-amber-400/30'
  if (rating >= 7)   return 'text-green-400 bg-green-400/15 border-green-400/30'
  if (rating >= 5)   return 'text-yellow-400 bg-yellow-400/15 border-yellow-400/30'
  return 'text-red-400 bg-red-400/15 border-red-400/30'
}

const RatingBadge = React.forwardRef<HTMLSpanElement, RatingBadgeProps>(
  ({ className, rating, max = 10, showIcon = true, size = 'md', ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border font-medium leading-none tabular-nums',
        size === 'sm' && 'px-2 py-0.5 text-[10px]',
        size === 'md' && 'px-2.5 py-1 text-xs',
        size === 'lg' && 'px-3 py-1.5 text-sm',
        ratingColor(rating),
        className
      )}
      aria-label={`Rating: ${rating} out of ${max}`}
      {...props}
    >
      {showIcon && <Star className="h-3 w-3 fill-current" aria-hidden="true" />}
      {rating.toFixed(1)}
    </span>
  )
)
RatingBadge.displayName = 'RatingBadge'

/* ── Status Badge ─────────────────────────────────────────────── */

const STATUS_CONFIG: Record<ContentStatus, { label: string; variant: BadgeProps['variant'] }> = {
  ongoing:   { label: 'Ongoing',   variant: 'success' },
  completed: { label: 'Completed', variant: 'info' },
  hiatus:    { label: 'On Hiatus', variant: 'warning' },
  upcoming:  { label: 'Upcoming',  variant: 'secondary' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
}

export interface StatusBadgeProps extends Omit<BadgeProps, 'variant'> {
  status: ContentStatus
}

const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ className, status, size, ...props }, ref) => {
    const { label, variant } = STATUS_CONFIG[status]
    return (
      <Badge
        ref={ref}
        variant={variant}
        size={size}
        dot
        className={className}
        aria-label={`Status: ${label}`}
        {...props}
      >
        {label}
      </Badge>
    )
  }
)
StatusBadge.displayName = 'StatusBadge'

/* ── Category Chip ────────────────────────────────────────────── */

const CATEGORY_CONFIG: Record<CategoryId, { label: string; color: string }> = {
  anime:    { label: 'Anime',    color: 'bg-rose-500/15 text-rose-400 border-rose-500/25' },
  movies:   { label: 'Movies',   color: 'bg-blue-500/15 text-blue-400 border-blue-500/25' },
  books:    { label: 'Books',    color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25' },
  games:    { label: 'Games',    color: 'bg-violet-500/15 text-violet-400 border-violet-500/25' },
  podcasts: { label: 'Podcasts', color: 'bg-orange-500/15 text-orange-400 border-orange-500/25' },
}

export interface CategoryChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  category: CategoryId
  size?: 'sm' | 'md'
}

const CategoryChip = React.forwardRef<HTMLSpanElement, CategoryChipProps>(
  ({ className, category, size = 'sm', ...props }, ref) => {
    const { label, color } = CATEGORY_CONFIG[category]
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-full border font-medium uppercase tracking-wider',
          size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs',
          color,
          className
        )}
        {...props}
      >
        {label}
      </span>
    )
  }
)
CategoryChip.displayName = 'CategoryChip'

/* ── Filter Chip ──────────────────────────────────────────────── */

export interface FilterChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
  count?: number
}

const FilterChip = React.forwardRef<HTMLButtonElement, FilterChipProps>(
  ({ className, selected = false, count, children, ...props }, ref) => (
    <button
      ref={ref}
      role="checkbox"
      aria-checked={selected}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5',
        'text-sm font-medium leading-none border',
        'cursor-pointer select-none transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        selected
          ? 'bg-primary/15 text-primary border-primary/40 shadow-sm'
          : 'bg-surface-2 text-muted-foreground border-border hover:bg-surface-3 hover:text-foreground hover:border-border/60',
        className
      )}
      {...props}
    >
      {children}
      {count !== undefined && (
        <span
          className={cn(
            'rounded-full px-1.5 py-px text-[10px] font-semibold leading-none',
            selected ? 'bg-primary/20 text-primary' : 'bg-surface-4 text-muted-foreground'
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
)
FilterChip.displayName = 'FilterChip'

export { Badge, GenreTag, RatingBadge, StatusBadge, CategoryChip, FilterChip, badgeVariants }
