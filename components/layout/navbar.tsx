'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { NAV_LINKS, SITE_CONFIG } from '@/constants/site'
import { MotionDiv } from '@/components/motion/motion-div'

/**
 * Navbar — Stage 1.1 Placeholder
 *
 * Functional navigation skeleton.
 * Full cinematic navbar treatment in Stage 1.2:
 * - Scroll-aware transparency transitions
 * - Mega menu with content previews
 * - Search overlay with AI suggestions
 * - User profile menu
 */
export function Navbar() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  // Scroll detection for navbar appearance
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-nav h-[var(--nav-height)] transition-all duration-300',
        isScrolled
          ? 'glass-strong border-b border-border'
          : 'bg-transparent'
      )}
    >
      <div className="container-wide flex h-full items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-80"
          aria-label={`${SITE_CONFIG.name} — Home`}
        >
          {/* Logo mark placeholder — replace with SVG in Stage 1.2 */}
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
            <span className="font-display text-sm font-semibold text-primary-foreground">
              L
            </span>
          </div>
          <span className="font-display text-lg font-medium tracking-tight text-foreground">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'nav-link rounded-md px-3 py-2',
                pathname === link.href && 'nav-link-active'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            aria-label="Search"
            className="
              flex h-9 w-9 items-center justify-center rounded-lg
              text-muted-foreground transition-colors duration-200
              hover:bg-accent hover:text-foreground
            "
          >
            <Search className="h-4 w-4" />
          </button>

          {/* Auth placeholder — replace with actual auth in Stage 2 */}
          <Link
            href="/signin"
            className="
              nav-link rounded-md px-3 py-2
              text-sm font-medium
            "
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="
              rounded-md bg-primary px-3 py-2
              text-sm font-medium text-primary-foreground
              transition-opacity duration-200 hover:opacity-90
            "
          >
            Get started
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="
            flex h-9 w-9 items-center justify-center rounded-lg
            text-muted-foreground transition-colors duration-200
            hover:bg-accent hover:text-foreground md:hidden
          "
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-expanded={isMobileOpen}
          aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <MotionDiv
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="glass-strong border-b border-border md:hidden"
        >
          <nav className="container-wide flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-200',
                  pathname === link.href
                    ? 'bg-accent text-foreground'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
              <Link
                href="/signin"
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="rounded-md bg-primary px-3 py-2.5 text-center text-sm font-medium text-primary-foreground"
              >
                Get started
              </Link>
            </div>
          </nav>
        </MotionDiv>
      )}
    </header>
  )
}
