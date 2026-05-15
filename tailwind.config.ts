import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './sections/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './providers/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        md: '2rem',
        lg: '2.5rem',
        xl: '3rem',
        '2xl': '4rem',
      },
    },
    extend: {
      colors: {
        surface: {
          0: 'hsl(var(--surface-0))',
          1: 'hsl(var(--surface-1))',
          2: 'hsl(var(--surface-2))',
          3: 'hsl(var(--surface-3))',
          4: 'hsl(var(--surface-4))',
        },
        primary: {
          DEFAULT:    'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          subtle:     'hsl(var(--primary-subtle))',
          muted:      'hsl(var(--primary-muted))',
        },
        secondary: {
          DEFAULT:    'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        border:     'hsl(var(--border))',
        input:      'hsl(var(--input))',
        ring:       'hsl(var(--ring))',
        muted: {
          DEFAULT:    'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT:    'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT:    'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        card: {
          DEFAULT:    'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT:    'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        category: {
          anime:    'hsl(var(--category-anime))',
          movies:   'hsl(var(--category-movies))',
          books:    'hsl(var(--category-books))',
          games:    'hsl(var(--category-games))',
          podcasts: 'hsl(var(--category-podcasts))',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        '2xs':        ['0.625rem', { lineHeight: '0.875rem' }],
        'display-sm': ['clamp(2.5rem, 5vw, 3.5rem)',  { lineHeight: '1.05' }],
        'display-md': ['clamp(3rem,   6vw, 4.5rem)',  { lineHeight: '1.02' }],
        'display-lg': ['clamp(3.5rem, 8vw, 6rem)',    { lineHeight: '1' }],
        'display-xl': ['clamp(4rem,  10vw, 8rem)',    { lineHeight: '0.95' }],
      },
      letterSpacing: {
        tightest: '-0.05em',
        ultra:    '0.25em',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '88': '22rem',
        '100':'25rem',
        '128':'32rem',
      },
      borderRadius: {
        xs:   '0.125rem',
        sm:   'calc(var(--radius) - 4px)',
        DEFAULT:'var(--radius)',
        md:   'calc(var(--radius) + 2px)',
        lg:   'calc(var(--radius) + 4px)',
        xl:   'calc(var(--radius) + 8px)',
        '2xl':'calc(var(--radius) + 12px)',
        '3xl':'1.5rem',
        '4xl':'2rem',
      },
      boxShadow: {
        'glow-sm':    '0 0 12px 2px hsl(var(--primary) / 0.15)',
        'glow':       '0 0 24px 4px hsl(var(--primary) / 0.2)',
        'glow-lg':    '0 0 48px 8px hsl(var(--primary) / 0.25)',
        'card':       '0 1px 3px hsl(0 0% 0% / 0.3), 0 4px 12px hsl(0 0% 0% / 0.2)',
        'card-hover': '0 4px 16px hsl(0 0% 0% / 0.4), 0 8px 32px hsl(0 0% 0% / 0.3)',
        'cinematic':  '0 24px 80px hsl(0 0% 0% / 0.6)',
      },
      backgroundImage: {
        'gradient-radial':   'radial-gradient(var(--tw-gradient-stops))',
        'gradient-cinematic':'linear-gradient(180deg, transparent 0%, hsl(var(--background)) 100%)',
      },
      keyframes: {
        'fade-in':      { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'fade-up':      { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'shimmer':      { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        'pulse-subtle': { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
        'scale-in':     { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
      },
      animation: {
        'fade-in':      'fade-in 0.4s ease-out',
        'fade-up':      'fade-up 0.5s ease-out',
        'shimmer':      'shimmer 2.5s linear infinite',
        'pulse-subtle': 'pulse-subtle 3s ease-in-out infinite',
        'scale-in':     'scale-in 0.3s ease-out',
      },
      screens: {
        xs: '475px',
        '3xl': '1600px',
        '4xl': '1920px',
      },
      zIndex: {
        'overlay': '100',
        'modal':   '200',
        'toast':   '300',
        'tooltip': '400',
        'nav':     '500',
        'max':     '9999',
      },
      aspectRatio: {
        'poster':  '2 / 3',
        'cinema':  '21 / 9',
      },
    },
  },
  plugins: [
    plugin(function ({ addBase, addUtilities }) {
      addBase({
        'html': {
          '-webkit-font-smoothing': 'antialiased',
          '-moz-osx-font-smoothing': 'grayscale',
        },
      })
      addUtilities({
        '.text-gradient': {
          'background-clip': 'text',
          '-webkit-background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
        '.scrollbar-none': {
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        },
      })
    }),
  ],
}

export default config
