'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Custom Hooks
   Reusable React hooks for UI and UX patterns
   ───────────────────────────────────────────────────────────── */

/* ── useMediaQuery ────────────────────────────────────────── */

/**
 * Track a CSS media query match.
 *
 * @example
 * const isDesktop = useMediaQuery('(min-width: 1024px)')
 * const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    setMatches(mq.matches)

    const handler = (e: MediaQueryListEvent) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])

  return matches
}

/* ── useScrollPosition ────────────────────────────────────── */

interface ScrollPosition {
  scrollY:      number
  scrollX:      number
  isScrolled:   boolean
  direction:    'up' | 'down' | null
  progress:     number        // 0–1 page scroll progress
}

/**
 * Track scroll position, direction, and progress.
 * Uses requestAnimationFrame for performance.
 */
export function useScrollPosition(threshold = 20): ScrollPosition {
  const [position, setPosition] = useState<ScrollPosition>({
    scrollY:    0,
    scrollX:    0,
    isScrolled: false,
    direction:  null,
    progress:   0,
  })

  const prevScrollY = useRef(0)
  const rafId = useRef<number>()

  const update = useCallback(() => {
    const scrollY    = window.scrollY
    const scrollX    = window.scrollX
    const direction  = scrollY > prevScrollY.current ? 'down' : 'up'
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight
    const progress   = docHeight > 0 ? scrollY / docHeight : 0

    prevScrollY.current = scrollY
    setPosition({
      scrollY,
      scrollX,
      isScrolled: scrollY > threshold,
      direction,
      progress,
    })
  }, [threshold])

  useEffect(() => {
    const onScroll = () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
      rafId.current = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [update])

  return position
}

/* ── useIntersectionObserver ──────────────────────────────── */

interface IntersectionOptions {
  threshold?: number | number[]
  rootMargin?: string
  root?: Element | null
  once?: boolean
}

/**
 * Track element visibility in the viewport.
 * Returns [ref, isIntersecting].
 *
 * @example
 * const [ref, isVisible] = useIntersectionObserver({ once: true })
 * <div ref={ref} className={isVisible ? 'visible' : 'hidden'} />
 */
export function useIntersectionObserver<T extends Element>(
  options: IntersectionOptions = {}
): [React.RefObject<T>, boolean] {
  const { threshold = 0, rootMargin = '0px', root = null, once = false } = options

  const ref = useRef<T>(null)
  const [isIntersecting, setIsIntersecting] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting)
        if (once && entry.isIntersecting) observer.disconnect()
      },
      { threshold, rootMargin, root }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, root, once])

  return [ref, isIntersecting]
}

/* ── useLocalStorage ──────────────────────────────────────── */

/**
 * Persist state in localStorage with SSR safety.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue
    try {
      const item = localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      const next = value instanceof Function ? value(storedValue) : value
      setStoredValue(next)
      localStorage.setItem(key, JSON.stringify(next))
    } catch (error) {
      console.warn(`useLocalStorage: failed to set key "${key}"`, error)
    }
  }

  return [storedValue, setValue]
}

/* ── useDebounce ──────────────────────────────────────────── */

/**
 * Debounce a value — useful for search inputs.
 *
 * @example
 * const debouncedQuery = useDebounce(query, 300)
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

/* ── useKeyboard ──────────────────────────────────────────── */

/**
 * Listen for a keyboard shortcut globally.
 *
 * @example
 * useKeyboard(['Meta', 'k'], () => openSearch())
 */
export function useKeyboard(
  keys: string[],
  callback: (e: KeyboardEvent) => void,
  enabled = true
): void {
  useEffect(() => {
    if (!enabled) return

    const handler = (e: KeyboardEvent) => {
      const pressed = keys.every((key) => {
        if (key === 'Meta')  return e.metaKey
        if (key === 'Ctrl')  return e.ctrlKey
        if (key === 'Shift') return e.shiftKey
        if (key === 'Alt')   return e.altKey
        return e.key.toLowerCase() === key.toLowerCase()
      })

      if (pressed) callback(e)
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [keys, callback, enabled])
}

/* ── useMounted ───────────────────────────────────────────── */

/**
 * Return true after the component mounts (avoids hydration mismatches).
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted
}

/* ── useBreakpoint ────────────────────────────────────────── */

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

const BREAKPOINTS: Record<Breakpoint, number> = {
  xs:   475,
  sm:   640,
  md:   768,
  lg:   1024,
  xl:   1280,
  '2xl': 1400,
}

/**
 * Check if the current viewport is at or above a breakpoint.
 *
 * @example
 * const isDesktop = useBreakpoint('lg')
 */
export function useBreakpoint(bp: Breakpoint): boolean {
  return useMediaQuery(`(min-width: ${BREAKPOINTS[bp]}px)`)
}
