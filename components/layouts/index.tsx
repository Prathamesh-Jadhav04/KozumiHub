import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Layout System
   Responsive, scalable layout primitives
   ───────────────────────────────────────────────────────────── */

/* ── Container ────────────────────────────────────────────────── */

const containerVariants = cva('mx-auto w-full px-4 sm:px-6', {
  variants: {
    width: {
      narrow:   'max-w-3xl',
      standard: 'max-w-5xl lg:px-8',
      wide:     'max-w-7xl lg:px-8',
      full:     'lg:px-8',
    },
  },
  defaultVariants: { width: 'wide' },
})

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  as?: React.ElementType
}

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, width, as: Tag = 'div', ...props }, ref) => (
    <Tag ref={ref} className={cn(containerVariants({ width }), className)} {...props} />
  )
)
Container.displayName = 'Container'

/* ── Section Wrapper ──────────────────────────────────────────── */

const sectionVariants = cva('relative w-full', {
  variants: {
    padding: {
      none: '',
      sm:   'py-10 md:py-14',
      md:   'py-14 md:py-20',
      lg:   'py-20 md:py-28',
      xl:   'py-28 md:py-36',
    },
    background: {
      none:      '',
      base:      'bg-background',
      surface:   'bg-surface-1',
      elevated:  'bg-surface-2',
      gradient:  'bg-gradient-to-b from-surface-1 to-background',
    },
  },
  defaultVariants: { padding: 'lg', background: 'none' },
})

export interface SectionWrapperProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof sectionVariants> {
  as?: React.ElementType
  bordered?: boolean
}

const SectionWrapper = React.forwardRef<HTMLElement, SectionWrapperProps>(
  ({ className, padding, background, as: Tag = 'section', bordered, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        sectionVariants({ padding, background }),
        bordered && 'border-t border-border',
        className
      )}
      {...props}
    />
  )
)
SectionWrapper.displayName = 'SectionWrapper'

/* ── Grid Layout ──────────────────────────────────────────────── */

const gridVariants = cva('grid', {
  variants: {
    cols: {
      1:    'grid-cols-1',
      2:    'grid-cols-1 sm:grid-cols-2',
      3:    'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      4:    'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
      5:    'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
      6:    'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6',
      auto: 'grid-cols-[repeat(auto-fill,minmax(180px,1fr))]',
    },
    gap: {
      none: 'gap-0',
      xs:   'gap-2',
      sm:   'gap-3',
      md:   'gap-4',
      lg:   'gap-5 md:gap-6',
      xl:   'gap-6 md:gap-8',
    },
  },
  defaultVariants: { cols: 4, gap: 'md' },
})

export interface GridLayoutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof gridVariants> {}

const GridLayout = React.forwardRef<HTMLDivElement, GridLayoutProps>(
  ({ className, cols, gap, ...props }, ref) => (
    <div ref={ref} className={cn(gridVariants({ cols, gap }), className)} {...props} />
  )
)
GridLayout.displayName = 'GridLayout'

/* ── Flex Layout ──────────────────────────────────────────────── */

const flexVariants = cva('flex', {
  variants: {
    direction: {
      row:    'flex-row',
      col:    'flex-col',
      'row-reverse': 'flex-row-reverse',
      'col-reverse': 'flex-col-reverse',
    },
    align: {
      start:   'items-start',
      center:  'items-center',
      end:     'items-end',
      stretch: 'items-stretch',
      baseline:'items-baseline',
    },
    justify: {
      start:   'justify-start',
      center:  'justify-center',
      end:     'justify-end',
      between: 'justify-between',
      around:  'justify-around',
      evenly:  'justify-evenly',
    },
    wrap: {
      wrap:   'flex-wrap',
      nowrap: 'flex-nowrap',
    },
    gap: {
      none: 'gap-0',
      xs:   'gap-1',
      sm:   'gap-2',
      md:   'gap-3',
      lg:   'gap-4',
      xl:   'gap-6',
    },
  },
  defaultVariants: {
    direction: 'row',
    align:     'center',
    justify:   'start',
    wrap:      'nowrap',
    gap:       'md',
  },
})

export interface FlexLayoutProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof flexVariants> {}

const FlexLayout = React.forwardRef<HTMLDivElement, FlexLayoutProps>(
  ({ className, direction, align, justify, wrap, gap, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(flexVariants({ direction, align, justify, wrap, gap }), className)}
      {...props}
    />
  )
)
FlexLayout.displayName = 'FlexLayout'

/* ── Bento Grid ───────────────────────────────────────────────── */
/**
 * Magazine-style asymmetric grid for featured content layouts.
 * Children use BentoCell for sizing.
 */

export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 3 | 4 | 6
}

const BentoGrid = React.forwardRef<HTMLDivElement, BentoGridProps>(
  ({ className, columns = 4, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'grid auto-rows-[200px] gap-3 md:gap-4',
        columns === 3 && 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        columns === 4 && 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
        columns === 6 && 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
BentoGrid.displayName = 'BentoGrid'

export type BentoCellSpan = 1 | 2 | 3 | 4

export interface BentoCellProps extends React.HTMLAttributes<HTMLDivElement> {
  colSpan?: BentoCellSpan
  rowSpan?: BentoCellSpan
}

const BentoCell = React.forwardRef<HTMLDivElement, BentoCellProps>(
  ({ className, colSpan = 1, rowSpan = 1, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'overflow-hidden rounded-xl border border-border bg-surface-2',
        colSpan === 1 && 'col-span-1',
        colSpan === 2 && 'col-span-1 sm:col-span-2',
        colSpan === 3 && 'col-span-1 sm:col-span-2 lg:col-span-3',
        colSpan === 4 && 'col-span-full',
        rowSpan === 1 && 'row-span-1',
        rowSpan === 2 && 'row-span-2',
        rowSpan === 3 && 'row-span-3',
        className
      )}
      {...props}
    />
  )
)
BentoCell.displayName = 'BentoCell'

/* ── Horizontal Scroll Row ────────────────────────────────────── */
/**
 * Horizontal scrollable row for content carousels.
 * Snap-based scrolling with hidden scrollbar.
 */

export interface ScrollRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Gap between items */
  gap?: 'sm' | 'md' | 'lg'
  /** Snap scroll to items */
  snap?: boolean
}

const ScrollRow = React.forwardRef<HTMLDivElement, ScrollRowProps>(
  ({ className, gap = 'md', snap = true, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex overflow-x-auto scrollbar-none',
        '-mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8', // bleed-to-edge
        gap === 'sm' && 'gap-2',
        gap === 'md' && 'gap-3 md:gap-4',
        gap === 'lg' && 'gap-4 md:gap-5',
        snap && 'snap-x snap-mandatory',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
ScrollRow.displayName = 'ScrollRow'

/* ── Scroll Item ──────────────────────────────────────────────── */

export interface ScrollItemProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'auto'
}

const ScrollItem = React.forwardRef<HTMLDivElement, ScrollItemProps>(
  ({ className, width = 'md', ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'shrink-0 snap-start',
        width === 'xs'   && 'w-32',
        width === 'sm'   && 'w-40',
        width === 'md'   && 'w-48 md:w-52',
        width === 'lg'   && 'w-56 md:w-64',
        width === 'xl'   && 'w-64 md:w-72',
        width === 'auto' && 'w-auto',
        className
      )}
      {...props}
    />
  )
)
ScrollItem.displayName = 'ScrollItem'

/* ── Page Wrapper ─────────────────────────────────────────────── */
/**
 * Top-level page container.
 * Accounts for fixed navbar height and adds padding.
 */

export interface PageWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Remove the top padding (for full-bleed hero sections) */
  noTopPad?: boolean
}

const PageWrapper = React.forwardRef<HTMLDivElement, PageWrapperProps>(
  ({ className, noTopPad = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'min-h-screen w-full',
        !noTopPad && 'pt-[var(--nav-height)]',
        className
      )}
      {...props}
    />
  )
)
PageWrapper.displayName = 'PageWrapper'

/* ── Divider ──────────────────────────────────────────────────── */

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical'
}

const Divider = React.forwardRef<HTMLHRElement, DividerProps>(
  ({ className, orientation = 'horizontal', ...props }, ref) => (
    <hr
      ref={ref}
      className={cn(
        'border-border',
        orientation === 'horizontal' && 'w-full border-t',
        orientation === 'vertical'   && 'h-full border-l',
        className
      )}
      {...props}
    />
  )
)
Divider.displayName = 'Divider'

export {
  Container, SectionWrapper, GridLayout, FlexLayout,
  BentoGrid, BentoCell, ScrollRow, ScrollItem, PageWrapper, Divider,
}
