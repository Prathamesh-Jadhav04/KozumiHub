import * as React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Section Header
   Reusable section title with optional eyebrow + see-all link
   ───────────────────────────────────────────────────────────── */

export interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  seeAllHref?: string
  seeAllLabel?: string
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
  action?: React.ReactNode
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  seeAllHref,
  seeAllLabel = 'See all',
  align = 'left',
  className,
  titleClassName,
  action,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-end justify-between gap-4',
        align === 'center' && 'flex-col items-center text-center',
        className
      )}
    >
      {/* Left: eyebrow + title + description */}
      <div className={cn('flex flex-col gap-1.5', align === 'center' && 'items-center')}>
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-ultra text-primary">
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            'font-display font-light tracking-tight text-foreground',
            'text-[clamp(1.5rem,3.5vw,2.25rem)] leading-tight',
            titleClassName
          )}
        >
          {title}
        </h2>
        {description && (
          <p className={cn('text-sm text-muted-foreground max-w-lg', align === 'center' && 'mx-auto')}>
            {description}
          </p>
        )}
      </div>

      {/* Right: action or see-all link */}
      {(seeAllHref || action) && align !== 'center' && (
        <div className="shrink-0">
          {action ?? (
            seeAllHref && (
              <Link
                href={seeAllHref}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5',
                  'text-sm font-medium text-muted-foreground',
                  'border border-border bg-surface-2',
                  'transition-all duration-200 hover:border-border/60 hover:bg-surface-3 hover:text-foreground',
                )}
              >
                {seeAllLabel}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )
          )}
        </div>
      )}
    </div>
  )
}
