import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Typography System
   Semantic, accessible, cinematic text hierarchy
   ───────────────────────────────────────────────────────────── */

/* ── Heading ──────────────────────────────────────────────────
   Main display component. Cormorant Garamond for editorial feel.
   ─────────────────────────────────────────────────────────── */

const headingVariants = cva('font-display font-light tracking-tight text-foreground', {
  variants: {
    level: {
      h1: 'text-display-xl leading-[0.95]',
      h2: 'text-display-lg leading-[1.02]',
      h3: 'text-display-md leading-[1.05]',
      h4: 'text-display-sm leading-[1.1]',
      h5: 'text-3xl leading-snug',
      h6: 'text-2xl leading-snug',
    },
    weight: {
      light:   'font-light',
      regular: 'font-normal',
      medium:  'font-medium',
      semibold:'font-semibold',
    },
    gradient: {
      none:   '',
      gold:   'text-gradient bg-gradient-to-br from-amber-200 via-primary to-amber-500',
      silver: 'text-gradient bg-gradient-to-br from-slate-200 via-slate-400 to-slate-300',
      aurora: 'text-gradient bg-gradient-to-r from-primary via-rose-400 to-primary',
    },
  },
  defaultVariants: {
    level: 'h2',
    weight: 'light',
    gradient: 'none',
  },
})

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, as, level = 'h2', weight, gradient, children, ...props }, ref) => {
    const Tag = as ?? level
    return (
      <Tag
        ref={ref}
        className={cn(headingVariants({ level, weight, gradient }), className)}
        {...props}
      >
        {children}
      </Tag>
    )
  }
)
Heading.displayName = 'Heading'

/* ── HeroTitle ────────────────────────────────────────────────
   Full-bleed cinematic title. Ultra-large, thin weight.
   ─────────────────────────────────────────────────────────── */

export interface HeroTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  gradient?: 'none' | 'gold' | 'silver' | 'aurora'
}

const HeroTitle = React.forwardRef<HTMLHeadingElement, HeroTitleProps>(
  ({ className, gradient = 'none', children, ...props }, ref) => (
    <h1
      ref={ref}
      className={cn(
        'font-display font-light tracking-tightest leading-[0.92]',
        'text-[clamp(3.5rem,9vw,8rem)]',
        gradient !== 'none' && 'text-gradient',
        gradient === 'gold'   && 'bg-gradient-to-br from-amber-200 via-primary to-amber-500',
        gradient === 'silver' && 'bg-gradient-to-br from-slate-200 via-slate-400 to-slate-300',
        gradient === 'aurora' && 'bg-gradient-to-r from-primary via-rose-400 to-primary',
        className
      )}
      {...props}
    >
      {children}
    </h1>
  )
)
HeroTitle.displayName = 'HeroTitle'

/* ── SectionTitle ─────────────────────────────────────────────
   Used for section headings throughout the product.
   ─────────────────────────────────────────────────────────── */

export interface SectionTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  eyebrow?: string
  description?: string
  align?: 'left' | 'center' | 'right'
}

const SectionTitle = React.forwardRef<HTMLHeadingElement, SectionTitleProps>(
  ({ className, eyebrow, description, align = 'left', children, ...props }, ref) => (
    <div className={cn('space-y-3', align === 'center' && 'text-center', align === 'right' && 'text-right')}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-ultra text-primary">
          {eyebrow}
        </p>
      )}
      <h2
        ref={ref}
        className={cn(
          'font-display font-light tracking-tight text-foreground',
          'text-[clamp(1.75rem,4vw,3rem)] leading-[1.05]',
          className
        )}
        {...props}
      >
        {children}
      </h2>
      {description && (
        <p className={cn('max-w-xl text-base leading-relaxed text-muted-foreground', align === 'center' && 'mx-auto')}>
          {description}
        </p>
      )}
    </div>
  )
)
SectionTitle.displayName = 'SectionTitle'

/* ── CardTitle ────────────────────────────────────────────────
   Compact title for cards and list items.
   ─────────────────────────────────────────────────────────── */

const cardTitleVariants = cva('font-display font-medium tracking-tight text-foreground leading-tight', {
  variants: {
    size: {
      sm: 'text-base',
      md: 'text-lg',
      lg: 'text-xl',
      xl: 'text-2xl',
    },
  },
  defaultVariants: { size: 'md' },
})

export interface CardTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof cardTitleVariants> {
  as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, size, as: Tag = 'h3', ...props }, ref) => (
    <Tag ref={ref} className={cn(cardTitleVariants({ size }), className)} {...props} />
  )
)
CardTitle.displayName = 'CardTitle'

/* ── Text ─────────────────────────────────────────────────────
   Flexible body text component for all prose content.
   ─────────────────────────────────────────────────────────── */

const textVariants = cva('font-body', {
  variants: {
    variant: {
      body:     'text-base leading-relaxed text-foreground',
      subtitle: 'text-lg leading-relaxed text-muted-foreground font-light',
      caption:  'text-sm leading-normal text-muted-foreground',
      meta:     'text-xs leading-normal text-muted-foreground',
      label:    'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
      overline: 'text-xs font-medium uppercase tracking-ultra text-primary',
    },
    weight: {
      light:   'font-light',
      regular: 'font-normal',
      medium:  'font-medium',
      semibold:'font-semibold',
      bold:    'font-bold',
    },
  },
  defaultVariants: { variant: 'body', weight: 'regular' },
})

export interface TextProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof textVariants> {
  as?: React.ElementType
}

const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  ({ className, variant, weight, as: Tag = 'p', ...props }, ref) => (
    <Tag ref={ref} className={cn(textVariants({ variant, weight }), className)} {...props} />
  )
)
Text.displayName = 'Text'

/* ── Prose ────────────────────────────────────────────────────
   Long-form rich text with full typographic rhythm.
   ─────────────────────────────────────────────────────────── */

const Prose = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'prose-kozumihub',
        'text-base leading-relaxed text-foreground/90',
        '[&>p]:mb-4 [&>p:last-child]:mb-0',
        '[&>h2]:font-display [&>h2]:text-2xl [&>h2]:font-light [&>h2]:mt-8 [&>h2]:mb-3',
        '[&>h3]:font-display [&>h3]:text-xl [&>h3]:font-medium [&>h3]:mt-6 [&>h3]:mb-2',
        '[&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-1 [&>ul]:mb-4',
        '[&>ol]:list-decimal [&>ol]:pl-5 [&>ol]:space-y-1 [&>ol]:mb-4',
        '[&>blockquote]:border-l-2 [&>blockquote]:border-primary/40',
        '[&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-muted-foreground',
        className
      )}
      {...props}
    />
  )
)
Prose.displayName = 'Prose'

/* ── Exports ─────────────────────────────────────────────────── */
export { Heading, HeroTitle, SectionTitle, CardTitle, Text, Prose, headingVariants, textVariants }
