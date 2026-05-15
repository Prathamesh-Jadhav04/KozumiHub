'use client'

/**
 * ThemeProvider
 *
 * Lightweight theme provider built without next-themes dependency
 * to keep bundle minimal in Stage 1.
 *
 * Replace with next-themes in production:
 * npm install next-themes
 * Then re-export from 'next-themes'
 */

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'dark' | 'light' | 'system'

interface ThemeProviderProps {
  children: React.ReactNode
  attribute?: string
  defaultTheme?: Theme
  enableSystem?: boolean
  disableTransitionOnChange?: boolean
}

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  resolvedTheme: 'dark' | 'light'
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  setTheme: () => null,
  resolvedTheme: 'dark',
})

export function ThemeProvider({
  children,
  attribute = 'class',
  defaultTheme = 'dark',
  enableSystem = false,
  disableTransitionOnChange = false,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme)
  const [resolvedTheme, setResolvedTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    // Read from localStorage on mount
    const stored = localStorage.getItem('kozumihub-theme') as Theme | null
    if (stored && ['dark', 'light', 'system'].includes(stored)) {
      setThemeState(stored)
    }
  }, [])

  useEffect(() => {
    let resolved: 'dark' | 'light' = 'dark'

    if (theme === 'system' && enableSystem) {
      resolved = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    } else if (theme === 'dark' || theme === 'light') {
      resolved = theme
    }

    setResolvedTheme(resolved)

    // Disable transitions if requested
    if (disableTransitionOnChange) {
      const css = document.createElement('style')
      css.textContent = '* { transition: none !important; }'
      document.head.appendChild(css)
      window.getComputedStyle(css).opacity // force reflow
      document.head.removeChild(css)
    }

    // Apply theme to document
    if (attribute === 'class') {
      document.documentElement.classList.remove('dark', 'light')
      document.documentElement.classList.add(resolved)
    } else {
      document.documentElement.setAttribute(attribute, resolved)
    }
  }, [theme, attribute, enableSystem, disableTransitionOnChange])

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme)
    localStorage.setItem('kozumihub-theme', newTheme)
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
