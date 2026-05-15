import * as React from 'react'
import { Loader2, AlertCircle, Ghost, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/buttons/button'
import { Text } from '@/components/typography'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Loading & Empty States
   Cinematic loading experiences that never feel boring
   ───────────────────────────────────────────────────────────── */

/* ── Base Skeleton ────────────────────────────────────────────── */

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rounded pill shape (for text lines) */
  pill?: boolean
  /** Circle shape (for avatars) */
  circle?: boolean
}

function Skeleton({ className, pill, circle, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden bg-surface-3',
        'before:absolute before:inset-0',
        'before:bg-gradient-to-r before:from-transparent before:via-surface-4/50 before:to-transparent',
        'before:animate-shimmer before:bg-[length:200%_100%]',
        pill   ? 'rounded-full' : 'rounded-md',
        circle ? 'rounded-full aspect-square' : '',
        className
      )}
      {...props}
    />
  )
}

/* ── Card Skeleton ────────────────────────────────────────────── */

interface CardSkeletonProps {
  variant?: 'media' | 'horizontal' | 'compact' | 'featured'
}

function CardSkeleton({ variant = 'media' }: CardSkeletonProps) {
  if (variant === 'horizontal') {
    return (
      <div className="flex gap-3 rounded-xl border border-border bg-card p-3">
        <Skeleton className="h-24 w-16 shrink-0 rounded-lg" />
        <div className="flex flex-1 flex-col gap-2 py-1">
          <Skeleton className="h-3 w-20 rounded-full" pill />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-3 w-32 rounded-full" pill />
        </div>
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-2.5">
        <Skeleton className="h-14 w-10 shrink-0 rounded-md" />
        <div className="flex flex-1 flex-col gap-1.5">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-3 w-2/3" pill />
        </div>
        <Skeleton className="h-6 w-10 rounded-full" pill />
      </div>
    )
  }

  if (variant === 'featured') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-border">
        <Skeleton className="aspect-[16/9] w-full rounded-none md:aspect-[21/9]" />
        <div className="absolute bottom-0 left-0 p-8 space-y-3 w-full">
          <Skeleton className="h-3 w-24 rounded-full" pill />
          <Skeleton className="h-10 w-2/3" />
          <Skeleton className="h-4 w-full max-w-sm" />
          <Skeleton className="h-4 w-3/4 max-w-xs" />
          <div className="flex gap-2 pt-1">
            <Skeleton className="h-10 w-28 rounded-lg" />
            <Skeleton className="h-10 w-10 rounded-lg" />
          </div>
        </div>
      </div>
    )
  }

  // Default: media card (poster)
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <Skeleton className="aspect-[2/3] w-full rounded-none" />
      <div className="flex flex-col gap-2 p-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2 rounded-full" pill />
        <div className="flex gap-1 pt-0.5">
          <Skeleton className="h-5 w-14 rounded-full" pill />
          <Skeleton className="h-5 w-16 rounded-full" pill />
        </div>
      </div>
    </div>
  )
}

/* ── Grid Skeleton ────────────────────────────────────────────── */

interface GridSkeletonProps {
  count?: number
  variant?: CardSkeletonProps['variant']
  columns?: 2 | 3 | 4 | 5
}

function GridSkeleton({ count = 8, variant = 'media', columns = 4 }: GridSkeletonProps) {
  const colClasses = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 md:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
  }

  return (
    <div
      className={cn('grid gap-4', colClasses[columns])}
      aria-label="Loading content…"
      aria-busy="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <CardSkeleton key={i} variant={variant} />
      ))}
    </div>
  )
}

/* ── Section Header Skeleton ──────────────────────────────────── */

function SectionHeaderSkeleton() {
  return (
    <div className="flex items-end justify-between">
      <div className="space-y-2">
        <Skeleton className="h-3 w-16 rounded-full" pill />
        <Skeleton className="h-8 w-48" />
      </div>
      <Skeleton className="h-8 w-20 rounded-lg" />
    </div>
  )
}

/* ── Loading Spinner ──────────────────────────────────────────── */

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  label?: string
  centered?: boolean
}

function LoadingSpinner({ size = 'md', label = 'Loading…', centered = false }: LoadingSpinnerProps) {
  const sizes = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-8 w-8' }

  return (
    <div
      role="status"
      aria-label={label}
      className={cn('flex items-center gap-3', centered && 'justify-center py-16')}
    >
      <Loader2
        className={cn('animate-spin text-muted-foreground', sizes[size])}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
      {centered && (
        <Text variant="caption" className="text-muted-foreground">
          {label}
        </Text>
      )}
    </div>
  )
}

/* ── Loading Overlay ──────────────────────────────────────────── */

interface LoadingOverlayProps {
  visible: boolean
  label?: string
  blur?: boolean
}

function LoadingOverlay({ visible, label = 'Loading…', blur = true }: LoadingOverlayProps) {
  if (!visible) return null

  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        'absolute inset-0 z-30 flex items-center justify-center rounded-xl',
        'bg-background/60',
        blur && 'backdrop-blur-sm',
      )}
    >
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
        <Text variant="caption" className="text-muted-foreground">
          {label}
        </Text>
      </div>
      <span className="sr-only">{label}</span>
    </div>
  )
}

/* ── Empty State ──────────────────────────────────────────────── */

export interface EmptyStateProps {
  title?: string
  description?: string
  icon?: React.ReactNode
  action?: {
    label: string
    onClick: () => void
  }
  className?: string
}

function EmptyState({
  title = 'Nothing here yet',
  description = 'Content will appear here once added.',
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 text-center',
        className
      )}
      role="status"
      aria-label={title}
    >
      {/* Decorative icon */}
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-3 text-muted-foreground">
        {icon ?? <Ghost className="h-7 w-7" aria-hidden="true" />}
      </div>

      <h3 className="font-display text-xl font-light text-foreground">{title}</h3>
      {description && (
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {action && (
        <Button variant="outline" size="sm" className="mt-6" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  )
}

/* ── Error State ──────────────────────────────────────────────── */

export interface ErrorStateProps {
  title?: string
  description?: string
  onRetry?: () => void
  className?: string
}

function ErrorState({
  title = 'Something went wrong',
  description = 'We encountered an error loading this content. Please try again.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center py-16 text-center',
        className
      )}
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertCircle className="h-7 w-7" aria-hidden="true" />
      </div>

      <h3 className="font-display text-xl font-light text-foreground">{title}</h3>
      {description && (
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          className="mt-6"
          leftIcon={<RefreshCw className="h-4 w-4" />}
          onClick={onRetry}
        >
          Try again
        </Button>
      )}
    </div>
  )
}

export {
  Skeleton, CardSkeleton, GridSkeleton, SectionHeaderSkeleton,
  LoadingSpinner, LoadingOverlay, EmptyState, ErrorState,
}
