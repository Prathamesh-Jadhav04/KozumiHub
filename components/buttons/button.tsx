'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Button System
   CVA-powered variants with consistent interaction model
   ───────────────────────────────────────────────────────────── */

const buttonVariants = cva(
  // Base styles applied to every variant
  [
    'relative inline-flex items-center justify-center gap-2',
    'whitespace-nowrap rounded-lg',
    'font-body text-sm font-medium',
    'transition-all duration-200 ease-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:pointer-events-none disabled:opacity-40',
    'select-none',
  ].join(' '),
  {
    variants: {
      variant: {
        // ── Primary — filled amber/gold, main CTAs
        primary: [
          'bg-primary text-primary-foreground',
          'shadow-sm shadow-primary/20',
          'hover:brightness-110 hover:shadow-md hover:shadow-primary/30',
          'active:brightness-95 active:scale-[0.98]',
        ].join(' '),

        // ── Secondary — subtle surface fill
        secondary: [
          'bg-surface-3 text-foreground border border-border',
          'hover:bg-surface-4 hover:border-border/80',
          'active:scale-[0.98]',
        ].join(' '),

        // ── Ghost — transparent, low-emphasis
        ghost: [
          'text-muted-foreground',
          'hover:bg-surface-3 hover:text-foreground',
          'active:scale-[0.98]',
        ].join(' '),

        // ── Outline — bordered, no fill
        outline: [
          'border border-border text-foreground bg-transparent',
          'hover:bg-surface-3 hover:border-primary/40 hover:text-foreground',
          'active:scale-[0.98]',
        ].join(' '),

        // ── Gradient — premium multi-stop gradient
        gradient: [
          'text-white border-0',
          'bg-gradient-to-r from-amber-500 via-primary to-amber-400',
          'shadow-md shadow-primary/25',
          'hover:shadow-lg hover:shadow-primary/35 hover:brightness-105',
          'active:scale-[0.98]',
          'before:absolute before:inset-0 before:rounded-lg before:opacity-0',
          'before:bg-white/10 before:transition-opacity hover:before:opacity-100',
        ].join(' '),

        // ── Destructive
        destructive: [
          'bg-destructive text-destructive-foreground',
          'hover:bg-destructive/90',
          'active:scale-[0.98]',
        ].join(' '),

        // ── Link — no decoration, text-only
        link: [
          'text-primary underline-offset-4 hover:underline',
          'h-auto p-0 rounded-none',
        ].join(' '),
      },

      size: {
        xs:   'h-7  px-2.5 py-1 text-xs rounded-md gap-1.5',
        sm:   'h-8  px-3   py-1.5 text-sm',
        md:   'h-10 px-4   py-2',
        lg:   'h-11 px-5   py-2.5 text-base',
        xl:   'h-12 px-6   py-3 text-base',
        icon: 'h-10 w-10 p-0',
        'icon-sm': 'h-8 w-8 p-0 rounded-md',
        'icon-lg': 'h-12 w-12 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

/* ── Props ───────────────────────────────────────────────────── */

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Render as child component (Radix Slot pattern) */
  asChild?: boolean
  /** Show loading spinner, disables button */
  loading?: boolean
  /** Icon placed before label */
  leftIcon?: React.ReactNode
  /** Icon placed after label */
  rightIcon?: React.ReactNode
}

/* ── Component ───────────────────────────────────────────────── */

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon && (
            <span className="shrink-0" aria-hidden="true">
              {leftIcon}
            </span>
          )
        )}
        {children}
        {!loading && rightIcon && (
          <span className="shrink-0" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </Comp>
    )
  }
)
Button.displayName = 'Button'

/* ── Icon Button ─────────────────────────────────────────────── */

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  icon: React.ReactNode
  label: string        // Required for accessibility
  loading?: boolean
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = 'ghost', size = 'icon', icon, label, loading, disabled, ...props }, ref) => (
    <button
      ref={ref}
      aria-label={label}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        icon
      )}
    </button>
  )
)
IconButton.displayName = 'IconButton'

export { Button, IconButton, buttonVariants }
