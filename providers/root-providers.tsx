'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'
import { ThemeProvider } from '@/providers/theme-provider'

interface RootProvidersProps {
  children: React.ReactNode
}

/**
 * RootProviders
 *
 * Wraps the entire application with all global providers.
 * Order matters: outer providers can affect inner ones.
 *
 * Current providers:
 * - ThemeProvider: Dark/light mode management
 * - QueryClientProvider: React Query for server state
 * - ReactQueryDevtools: Dev tools (dev only)
 *
 * Future providers to add:
 * - AuthProvider: Authentication context
 * - ToastProvider: Global notifications
 * - ModalProvider: Global modal stack
 * - AnalyticsProvider: Event tracking
 */
export function RootProviders({ children }: RootProvidersProps) {
  // Create QueryClient inside component to avoid shared state between requests
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Window focus refetch disabled for entertainment content (no real-time needs)
            refetchOnWindowFocus: false,
            // Retry once on failure
            retry: 1,
            // 5 minute stale time for content data
            staleTime: 1000 * 60 * 5,
            // 30 minute garbage collection
            gcTime: 1000 * 60 * 30,
          },
          mutations: {
            retry: 0,
          },
        },
      })
  )

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <QueryClientProvider client={queryClient}>
        {children}
        {process.env.NODE_ENV === 'development' && (
          <ReactQueryDevtools
            initialIsOpen={false}
            buttonPosition="bottom-left"
          />
        )}
      </QueryClientProvider>
    </ThemeProvider>
  )
}
