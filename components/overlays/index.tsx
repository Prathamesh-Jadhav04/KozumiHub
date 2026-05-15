'use client'

import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { IconButton } from '@/components/buttons/button'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Modal & Overlay System
   Accessible, cinematic overlay experiences
   ───────────────────────────────────────────────────────────── */

/* ── Backdrop ─────────────────────────────────────────────────── */

const Backdrop = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'fixed inset-0 z-overlay',
      'bg-surface-0/80 backdrop-blur-sm',
      'data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-in',
      className
    )}
    {...props}
  />
))
Backdrop.displayName = 'Backdrop'

/* ── Modal (Dialog) ───────────────────────────────────────────── */

const Modal       = DialogPrimitive.Root
const ModalTrigger= DialogPrimitive.Trigger
const ModalPortal = DialogPrimitive.Portal
const ModalClose  = DialogPrimitive.Close

const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-overlay bg-surface-0/80 backdrop-blur-sm',
      'data-[state=open]:animate-fade-in',
      className
    )}
    {...props}
  />
))
ModalOverlay.displayName = DialogPrimitive.Overlay.displayName

export interface ModalContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  showClose?: boolean
}

const ModalContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  ModalContentProps
>(({ className, size = 'md', showClose = true, children, ...props }, ref) => {
  const sizeClasses = {
    sm:   'max-w-sm',
    md:   'max-w-lg',
    lg:   'max-w-2xl',
    xl:   'max-w-4xl',
    full: 'max-w-[95vw]',
  }

  return (
    <ModalPortal>
      <ModalOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          'fixed left-1/2 top-1/2 z-modal -translate-x-1/2 -translate-y-1/2',
          'w-full rounded-2xl',
          'bg-surface-1 border border-border shadow-cinematic',
          'data-[state=open]:animate-scale-in',
          'focus:outline-none',
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {children}
        {showClose && (
          <DialogPrimitive.Close asChild>
            <IconButton
              icon={<X className="h-4 w-4" />}
              label="Close dialog"
              variant="ghost"
              size="icon-sm"
              className="absolute right-4 top-4 text-muted-foreground"
            />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </ModalPortal>
  )
})
ModalContent.displayName = DialogPrimitive.Content.displayName

const ModalHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex flex-col gap-1 border-b border-border px-6 py-5', className)}
      {...props}
    />
  )
)
ModalHeader.displayName = 'ModalHeader'

const ModalTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('font-display text-xl font-medium text-foreground tracking-tight', className)}
    {...props}
  />
))
ModalTitle.displayName = DialogPrimitive.Title.displayName

const ModalDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
))
ModalDescription.displayName = DialogPrimitive.Description.displayName

const ModalBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('px-6 py-5', className)} {...props} />
  )
)
ModalBody.displayName = 'ModalBody'

const ModalFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center justify-end gap-2 border-t border-border px-6 py-4', className)}
      {...props}
    />
  )
)
ModalFooter.displayName = 'ModalFooter'

/* ── Drawer (Bottom Sheet) ────────────────────────────────────── */

export interface DrawerProps {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  title?: string
  side?: 'bottom' | 'right' | 'left'
}

function Drawer({ open, onClose, children, title, side = 'bottom' }: DrawerProps) {
  // Close on Escape
  React.useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (open) document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  const positionClasses = {
    bottom: 'inset-x-0 bottom-0 rounded-t-2xl max-h-[90vh]',
    right:  'inset-y-0 right-0 rounded-l-2xl w-full max-w-md h-full',
    left:   'inset-y-0 left-0 rounded-r-2xl w-full max-w-md h-full',
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-overlay bg-surface-0/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title ?? 'Drawer'}
        className={cn(
          'fixed z-modal overflow-hidden',
          'bg-surface-1 border border-border shadow-cinematic',
          'animate-fade-up',
          positionClasses[side],
        )}
      >
        {/* Handle (bottom drawer only) */}
        {side === 'bottom' && (
          <div className="flex justify-center pt-3 pb-1">
            <div className="h-1 w-10 rounded-full bg-surface-4" aria-hidden="true" />
          </div>
        )}

        {/* Header */}
        {(title || side !== 'bottom') && (
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            {title && (
              <h2 className="font-display text-lg font-medium text-foreground">{title}</h2>
            )}
            <IconButton
              icon={<X className="h-4 w-4" />}
              label="Close"
              variant="ghost"
              size="icon-sm"
              className="ml-auto text-muted-foreground"
              onClick={onClose}
            />
          </div>
        )}

        {/* Content */}
        <div className="overflow-y-auto scrollbar-thin p-6">{children}</div>
      </div>
    </>
  )
}

/* ── Glass Panel ──────────────────────────────────────────────── */

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  strength?: 'light' | 'medium' | 'strong'
  bordered?: boolean
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
}

const GlassPanel = React.forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, strength = 'medium', bordered = true, rounded = 'xl', children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        strength === 'light'  && 'bg-surface-2/40 backdrop-blur-sm',
        strength === 'medium' && 'bg-surface-2/60 backdrop-blur-md',
        strength === 'strong' && 'bg-surface-2/85 backdrop-blur-xl',
        bordered && 'border border-border/60',
        rounded === 'sm'  && 'rounded-lg',
        rounded === 'md'  && 'rounded-xl',
        rounded === 'lg'  && 'rounded-2xl',
        rounded === 'xl'  && 'rounded-3xl',
        rounded === '2xl' && 'rounded-[2rem]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
)
GlassPanel.displayName = 'GlassPanel'

/* ── Floating Panel ───────────────────────────────────────────── */

export interface FloatingPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center'
}

const FloatingPanel = React.forwardRef<HTMLDivElement, FloatingPanelProps>(
  ({ className, position = 'bottom-right', children, ...props }, ref) => {
    const posClasses = {
      'top-left':     'top-4 left-4',
      'top-right':    'top-4 right-4',
      'bottom-left':  'bottom-4 left-4',
      'bottom-right': 'bottom-4 right-4',
      'center':       'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'fixed z-toast',
          posClasses[position],
          className
        )}
        {...props}
      >
        <GlassPanel strength="strong" bordered rounded="lg" className="shadow-cinematic p-4">
          {children}
        </GlassPanel>
      </div>
    )
  }
)
FloatingPanel.displayName = 'FloatingPanel'

export {
  Modal, ModalTrigger, ModalContent, ModalHeader, ModalTitle,
  ModalDescription, ModalBody, ModalFooter, ModalClose,
  Drawer, GlassPanel, FloatingPanel, Backdrop,
}
