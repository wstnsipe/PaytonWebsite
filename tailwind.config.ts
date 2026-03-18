import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette — deep forest, natural, premium
        forest: {
          deep:    '#0F1A0F', // Near-black with green undertone — dark sections, hero overlays
          DEFAULT: '#2D5A27', // Canopy green — primary accent, CTAs, links
          light:   '#4A7C42', // Leaf bright — hover states
          muted:   '#6B9E63', // Soft green — subtle accents
        },
        stone: {
          warm:    '#F8F6F2', // Off-white — section backgrounds
          light:   '#EEEBE5', // Light surface — card backgrounds
          mid:     '#C8C4BC', // Dividers, borders
          DEFAULT: '#6B6B67', // Muted text
          dark:    '#1C1C1A', // Body text / headings
        },
      },
      fontFamily: {
        // Display serif — used for hero headlines and editorial moments
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        // Sans — used for body, UI, navigation
        sans:    ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['clamp(3rem, 6vw, 5rem)',   { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'display-xl':  ['clamp(2.25rem, 4vw, 3.5rem)', { lineHeight: '1.1',  letterSpacing: '-0.02em'  }],
        'display-lg':  ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'display-md':  ['clamp(1.375rem, 2vw, 1.875rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      spacing: {
        'section':    '6rem',   // 96px — standard section padding
        'section-sm': '4rem',   // 64px — tighter sections on mobile
        'section-lg': '8rem',   // 128px — generous sections on desktop
      },
      maxWidth: {
        'content': '1200px',
        'prose':   '720px',
        'narrow':  '480px',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      animation: {
        'fade-up':      'fadeUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) both',
        'fade-up-slow': 'fadeUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) both',
        'fade-in':      'fadeIn 0.5s ease both',
      },
    },
  },
  plugins: [],
}

export default config
