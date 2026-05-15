import Link from 'next/link'
import { SITE_CONFIG, FOOTER_LINKS } from '@/constants/site'

/**
 * Footer — Stage 1.1 Placeholder
 *
 * Structural footer skeleton.
 * Full treatment in Stage 1.4:
 * - Newsletter signup integration
 * - Social links with hover animations
 * - Dynamic content categories
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface-0">
      <div className="container-wide">
        {/* Main footer content */}
        <div className="grid grid-cols-2 gap-8 py-12 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 transition-opacity hover:opacity-80">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
                <span className="font-display text-sm font-semibold text-primary-foreground">K</span>
              </div>
              <span className="font-display text-lg font-medium text-foreground">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.description}
            </p>

            {/* Social links placeholder */}
            <div className="mt-4 flex items-center gap-3">
              {/* Social icons will be added in Stage 1.4 */}
              {['Twitter', 'Discord', 'Instagram'].map((social) => (
                <div
                  key={social}
                  className="h-8 w-8 rounded-lg border border-border bg-surface-2"
                  aria-label={social}
                />
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((section) => (
            <div key={section.heading}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {section.heading}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-foreground">
              Terms of Service
            </Link>
            <Link href="/cookies" className="transition-colors hover:text-foreground">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
