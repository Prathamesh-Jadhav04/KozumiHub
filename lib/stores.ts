import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import type { CategoryId } from '@/constants/site'

/* ─────────────────────────────────────────────────────────────
   LUMINARY — Zustand Stores
   Global client-side state management
   ───────────────────────────────────────────────────────────── */

/* ── UI Store ─────────────────────────────────────────────── */

interface UIState {
  // Navigation
  isMobileNavOpen:    boolean
  isSearchOpen:       boolean
  activeCategory:     CategoryId | null

  // Modals
  activeModal:        string | null
  modalData:          unknown

  // Actions
  openMobileNav:  ()                        => void
  closeMobileNav: ()                        => void
  openSearch:     ()                        => void
  closeSearch:    ()                        => void
  setCategory:    (cat: CategoryId | null)  => void
  openModal:      (id: string, data?: unknown) => void
  closeModal:     ()                        => void
}

export const useUIStore = create<UIState>()(
  devtools(
    (set) => ({
      isMobileNavOpen: false,
      isSearchOpen:    false,
      activeCategory:  null,
      activeModal:     null,
      modalData:       null,

      openMobileNav:  () => set({ isMobileNavOpen: true },  false, 'openMobileNav'),
      closeMobileNav: () => set({ isMobileNavOpen: false }, false, 'closeMobileNav'),
      openSearch:     () => set({ isSearchOpen: true },     false, 'openSearch'),
      closeSearch:    () => set({ isSearchOpen: false },    false, 'closeSearch'),

      setCategory: (cat) =>
        set({ activeCategory: cat }, false, 'setCategory'),

      openModal: (id, data = null) =>
        set({ activeModal: id, modalData: data }, false, 'openModal'),

      closeModal: () =>
        set({ activeModal: null, modalData: null }, false, 'closeModal'),
    }),
    { name: 'kozumihub-ui' }
  )
)

/* ── User Preferences Store ───────────────────────────────── */

interface UserPreferencesState {
  // Display
  theme:                'dark' | 'light' | 'system'
  reducedMotion:        boolean

  // Discovery preferences
  preferredCategories:  CategoryId[]
  preferredGenres:      string[]
  preferredLanguages:   string[]
  explicitContent:      boolean

  // Actions
  setTheme:               (theme: 'dark' | 'light' | 'system') => void
  setReducedMotion:       (v: boolean)                          => void
  toggleCategory:         (cat: CategoryId)                     => void
  toggleGenre:            (genre: string)                       => void
  toggleLanguage:         (lang: string)                        => void
  setExplicitContent:     (v: boolean)                          => void
  resetPreferences:       ()                                    => void
}

const defaultPreferences: Omit<
  UserPreferencesState,
  | 'setTheme' | 'setReducedMotion' | 'toggleCategory'
  | 'toggleGenre' | 'toggleLanguage' | 'setExplicitContent' | 'resetPreferences'
> = {
  theme:                'dark',
  reducedMotion:        false,
  preferredCategories:  [],
  preferredGenres:      [],
  preferredLanguages:   ['en'],
  explicitContent:      false,
}

export const usePreferencesStore = create<UserPreferencesState>()(
  devtools(
    persist(
      (set) => ({
        ...defaultPreferences,

        setTheme: (theme) =>
          set({ theme }, false, 'setTheme'),

        setReducedMotion: (v) =>
          set({ reducedMotion: v }, false, 'setReducedMotion'),

        toggleCategory: (cat) =>
          set(
            (state) => ({
              preferredCategories: state.preferredCategories.includes(cat)
                ? state.preferredCategories.filter((c) => c !== cat)
                : [...state.preferredCategories, cat],
            }),
            false,
            'toggleCategory'
          ),

        toggleGenre: (genre) =>
          set(
            (state) => ({
              preferredGenres: state.preferredGenres.includes(genre)
                ? state.preferredGenres.filter((g) => g !== genre)
                : [...state.preferredGenres, genre],
            }),
            false,
            'toggleGenre'
          ),

        toggleLanguage: (lang) =>
          set(
            (state) => ({
              preferredLanguages: state.preferredLanguages.includes(lang)
                ? state.preferredLanguages.filter((l) => l !== lang)
                : [...state.preferredLanguages, lang],
            }),
            false,
            'toggleLanguage'
          ),

        setExplicitContent: (v) =>
          set({ explicitContent: v }, false, 'setExplicitContent'),

        resetPreferences: () =>
          set(defaultPreferences, false, 'resetPreferences'),
      }),
      {
        name:    'kozumihub-preferences',
        version: 1,
        // Only persist relevant fields
        partialize: (state) => ({
          theme:                state.theme,
          reducedMotion:        state.reducedMotion,
          preferredCategories:  state.preferredCategories,
          preferredGenres:      state.preferredGenres,
          preferredLanguages:   state.preferredLanguages,
          explicitContent:      state.explicitContent,
        }),
      }
    ),
    { name: 'kozumihub-preferences' }
  )
)
