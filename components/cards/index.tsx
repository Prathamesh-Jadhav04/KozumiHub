'use client'

import * as React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Play, Plus, BookmarkPlus, MoreHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { RatingBadge, CategoryChip, GenreTag, StatusBadge } from '@/components/badges'
import { CardTitle, Text } from '@/components/typography'
import { IconButton } from '@/components/buttons/button'
import type { CategoryId, ContentStatus } from '@/types/content'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Card System
   Cinematic content cards for discovery interfaces
   ───────────────────────────────────────────────────────────── */

/* ── Shared Card Props ────────────────────────────────────────── */

export interface BaseCardProps {
  id: string
  title: string
  slug: string
  category: CategoryId
  coverImage: string
  rating?: number
  genres?: string[]
  year?: number
  status?: ContentStatus
  href?: string
  onWatchlist?: (id: string) => void
  className?: string
}

/* ── Card Image ───────────────────────────────────────────────── */

interface CardImageProps {
  src: string
  alt: string
  aspectRatio?: 'poster' | 'landscape' | 'square' | 'banner'
  className?: string
  priority?: boolean
}

function CardImage({ src, alt, aspectRatio = 'poster', className, priority }: CardImageProps) {
  const aspectClasses = {
    poster:    'aspect-[2/3]',
    landscape: 'aspect-[16/9]',
    square:    'aspect-square',
    banner:    'aspect-[16/5]',
  }

  return (
    <div className={cn('relative overflow-hidden bg-surface-2', aspectClasses[aspectRatio], className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        priority={priority}
      />
      {/* Cinematic gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-surface-0/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
    </div>
  )
}

/* ── Media Card ───────────────────────────────────────────────── */
/**
 * Primary card for grid/discovery layouts.
 * Poster aspect ratio, hover reveals actions.
 */

export interface MediaCardProps extends BaseCardProps {
  priority?: boolean
}

const MediaCard = React.forwardRef<HTMLDivElement, MediaCardProps>(
  (
    {
      id, title, slug, category, coverImage, rating, genres, year, status,
      href, onWatchlist, className, priority,
    },
    ref
  ) => {
    const cardHref = href ?? `/${category}/${slug}`

    return (
      <div
        ref={ref}
        className={cn(
          'group relative flex flex-col overflow-hidden rounded-xl',
          'bg-card border border-border',
          'transition-all duration-300 ease-out',
          'hover:border-primary/20 hover:shadow-card-hover hover:-translate-y-0.5',
          className
        )}
      >
        <Link href={cardHref} className="relative block" tabIndex={-1} aria-hidden="true">
          <CardImage src={coverImage} alt={title} priority={priority} />
          {/* Rating overlay top-right */}
          {rating !== undefined && (
            <div className="absolute right-2 top-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <RatingBadge rating={rating} size="sm" />
            </div>
          )}
          {/* Action overlay */}
          <div className="absolute bottom-2 left-0 right-0 flex items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
            <IconButton
              icon={<Play className="h-4 w-4 fill-current" />}
              label={`View ${title}`}
              variant="primary"
              size="icon-sm"
              className="rounded-full shadow-lg"
              onClick={(e) => { e.preventDefault(); /* open preview */ }}
            />
            {onWatchlist && (
              <IconButton
                icon={<Plus className="h-4 w-4" />}
                label={`Add ${title} to watchlist`}
                variant="secondary"
                size="icon-sm"
                className="rounded-full shadow-lg"
                onClick={(e) => { e.preventDefault(); onWatchlist(id) }}
              />
            )}
          </div>
        </Link>

        {/* Card body */}
        <div className="flex flex-1 flex-col gap-1.5 p-3">
          <Link href={cardHref} className="group/title">
            <CardTitle
              size="sm"
              className="line-clamp-2 transition-colors duration-150 group-hover/title:text-primary"
            >
              {title}
            </CardTitle>
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            {year && <Text variant="meta" as="span">{year}</Text>}
            {year && status && <span className="text-border" aria-hidden>·</span>}
            {status && <StatusBadge status={status} size="xs" />}
          </div>

          {genres && genres.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-0.5">
              {genres.slice(0, 2).map((g) => (
                <GenreTag key={g} genre={g} />
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }
)
MediaCard.displayName = 'MediaCard'

/* ── Featured Card ────────────────────────────────────────────── */
/**
 * Hero-scale card for spotlighted content.
 * Landscape aspect, full-bleed image with editorial overlay.
 */

export interface FeaturedCardProps extends BaseCardProps {
  description?: string
  priority?: boolean
}

const FeaturedCard = React.forwardRef<HTMLDivElement, FeaturedCardProps>(
  (
    {
      id, title, slug, category, coverImage, rating, genres, year,
      description, href, onWatchlist, className, priority,
    },
    ref
  ) => {
    const cardHref = href ?? `/${category}/${slug}`

    return (
      <div
        ref={ref}
        className={cn(
          'group relative overflow-hidden rounded-2xl',
          'border border-border bg-surface-2',
          'transition-all duration-500 ease-out',
          'hover:border-primary/20 hover:shadow-cinematic',
          className
        )}
      >
        {/* Full background image */}
        <div className="relative aspect-[16/9] md:aspect-[21/9]">
          <Image
            src={coverImage}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 80vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            priority={priority}
          />

          {/* Gradient overlay — editorial bottom */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-surface-0 via-surface-0/50 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-surface-0/80 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex flex-col gap-3 md:max-w-lg">
            <div className="flex items-center gap-2">
              <CategoryChip category={category} />
              {rating && <RatingBadge rating={rating} />}
              {year && <Text variant="meta" as="span" className="text-muted-foreground/70">{year}</Text>}
            </div>

            <Link href={cardHref}>
              <h2 className={cn(
                'font-display font-light tracking-tight text-foreground',
                'text-[clamp(1.5rem,4vw,2.5rem)] leading-tight',
                'transition-colors duration-200 hover:text-primary',
              )}>
                {title}
              </h2>
            </Link>

            {description && (
              <Text variant="caption" className="line-clamp-2 text-muted-foreground">
                {description}
              </Text>
            )}

            {genres && genres.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {genres.slice(0, 3).map((g) => (
                  <GenreTag key={g} genre={g} />
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 pt-1">
              <Link
                href={cardHref}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg px-4 py-2',
                  'bg-primary text-primary-foreground text-sm font-medium',
                  'transition-all duration-200 hover:brightness-110',
                )}
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Explore
              </Link>
              {onWatchlist && (
                <IconButton
                  icon={<BookmarkPlus className="h-4 w-4" />}
                  label={`Add ${title} to watchlist`}
                  variant="secondary"
                  onClick={() => onWatchlist(id)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }
)
FeaturedCard.displayName = 'FeaturedCard'

/* ── Compact Card ─────────────────────────────────────────────── */
/**
 * Dense card for sidebars, lists, and secondary content.
 */

const CompactCard = React.forwardRef<HTMLDivElement, BaseCardProps>(
  ({ id, title, slug, category, coverImage, rating, year, href, className }, ref) => {
    const cardHref = href ?? `/${category}/${slug}`

    return (
      <div
        ref={ref}
        className={cn(
          'group flex items-center gap-3 rounded-lg p-2.5',
          'border border-border bg-card',
          'transition-all duration-200 hover:bg-surface-3 hover:border-border/60',
          className
        )}
      >
        {/* Thumbnail */}
        <Link href={cardHref} tabIndex={-1} aria-hidden="true">
          <div className="relative h-14 w-10 shrink-0 overflow-hidden rounded-md bg-surface-3">
            <Image
              src={coverImage}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Info */}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Link href={cardHref}>
            <CardTitle size="sm" className="truncate transition-colors group-hover:text-primary">
              {title}
            </CardTitle>
          </Link>
          <div className="flex items-center gap-1.5">
            <CategoryChip category={category} size="sm" />
            {year && <Text variant="meta" as="span">{year}</Text>}
          </div>
        </div>

        {/* Rating */}
        {rating !== undefined && <RatingBadge rating={rating} size="sm" showIcon />}
      </div>
    )
  }
)
CompactCard.displayName = 'CompactCard'

/* ── Horizontal Card ──────────────────────────────────────────── */
/**
 * Wide card for list-style layouts. Image on left, content on right.
 */

export interface HorizontalCardProps extends BaseCardProps {
  description?: string
  rank?: number
}

const HorizontalCard = React.forwardRef<HTMLDivElement, HorizontalCardProps>(
  (
    { id, title, slug, category, coverImage, rating, genres, year, status,
      description, rank, href, onWatchlist, className },
    ref
  ) => {
    const cardHref = href ?? `/${category}/${slug}`

    return (
      <div
        ref={ref}
        className={cn(
          'group flex gap-4 rounded-xl p-3',
          'border border-border bg-card',
          'transition-all duration-200 hover:bg-surface-3 hover:border-border/60',
          className
        )}
      >
        {/* Rank number */}
        {rank !== undefined && (
          <div className="hidden w-6 shrink-0 items-center justify-center sm:flex">
            <Text variant="meta" className="font-semibold text-muted-foreground/50 tabular-nums">
              {String(rank).padStart(2, '0')}
            </Text>
          </div>
        )}

        {/* Poster */}
        <Link href={cardHref} tabIndex={-1} aria-hidden="true" className="shrink-0">
          <div className="relative h-24 w-16 overflow-hidden rounded-lg bg-surface-3 sm:h-28 sm:w-20">
            <Image
              src={coverImage}
              alt={title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <CategoryChip category={category} size="sm" />
            {rating !== undefined && <RatingBadge rating={rating} size="sm" />}
          </div>

          <Link href={cardHref}>
            <CardTitle size="md" className="line-clamp-2 transition-colors group-hover:text-primary">
              {title}
            </CardTitle>
          </Link>

          {description && (
            <Text variant="caption" className="line-clamp-2 text-muted-foreground">
              {description}
            </Text>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {year && <Text variant="meta" as="span">{year}</Text>}
            {status && <StatusBadge status={status} size="xs" />}
            {genres && genres.slice(0, 2).map((g) => <GenreTag key={g} genre={g} />)}
          </div>
        </div>

        {/* Actions */}
        {onWatchlist && (
          <div className="flex shrink-0 items-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <IconButton
              icon={<BookmarkPlus className="h-4 w-4" />}
              label={`Add ${title} to watchlist`}
              variant="ghost"
              size="icon-sm"
              onClick={() => onWatchlist(id)}
            />
          </div>
        )}
      </div>
    )
  }
)
HorizontalCard.displayName = 'HorizontalCard'

/* ── Overlay Card ─────────────────────────────────────────────── */
/**
 * Square card where content overlays the image directly.
 * Good for featured grids and bento layouts.
 */

export interface OverlayCardProps extends BaseCardProps {
  description?: string
  aspectRatio?: 'square' | 'poster' | 'landscape'
}

const OverlayCard = React.forwardRef<HTMLDivElement, OverlayCardProps>(
  (
    { id, title, slug, category, coverImage, rating, genres,
      description, href, onWatchlist, className, aspectRatio = 'square' },
    ref
  ) => {
    const cardHref = href ?? `/${category}/${slug}`
    const aspectClasses = {
      square:    'aspect-square',
      poster:    'aspect-[2/3]',
      landscape: 'aspect-[16/9]',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'group relative overflow-hidden rounded-xl',
          'border border-border',
          aspectClasses[aspectRatio],
          className
        )}
      >
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Always-on gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-surface-0/90 via-surface-0/30 to-transparent"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <CategoryChip category={category} size="sm" />
              {rating !== undefined && <RatingBadge rating={rating} size="sm" />}
            </div>

            <Link href={cardHref}>
              <h3 className={cn(
                'font-display font-medium leading-tight text-foreground',
                'text-lg transition-colors duration-150 hover:text-primary',
              )}>
                {title}
              </h3>
            </Link>

            {genres && genres.length > 0 && (
              <div className="flex flex-wrap gap-1 opacity-0 transition-all duration-200 group-hover:opacity-100">
                {genres.slice(0, 2).map((g) => <GenreTag key={g} genre={g} />)}
              </div>
            )}
          </div>
        </div>

        {/* Hover actions top-right */}
        {onWatchlist && (
          <div className="absolute right-2 top-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <IconButton
              icon={<Plus className="h-4 w-4" />}
              label={`Add ${title} to watchlist`}
              variant="secondary"
              size="icon-sm"
              className="rounded-full backdrop-blur-sm"
              onClick={() => onWatchlist(id)}
            />
          </div>
        )}
      </div>
    )
  }
)
OverlayCard.displayName = 'OverlayCard'

/* ── Grid Card (skeleton-compatible) ─────────────────────────── */
/**
 * Thin wrapper that applies consistent grid spacing.
 * Use inside GridLayout for uniform card grids.
 */
const GridCard = React.forwardRef<HTMLDivElement, MediaCardProps>(
  (props, ref) => <MediaCard ref={ref} {...props} />
)
GridCard.displayName = 'GridCard'

export { MediaCard, FeaturedCard, CompactCard, HorizontalCard, OverlayCard, GridCard }
