import type { Config } from 'tailwindcss'

/**
 * Digital Squad design system — extracted from the Webflow build.
 *
 * Fonts:  IBM Plex Sans Variable (body/button) · IBM Plex Serif (headings)
 *         IBM Plex Mono (labels/eyebrows)      · Raveo Display (display hero)
 * Colors: Red #ed264b primary · deep cream backgrounds · near-black ink
 */
const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand
        red: {
          DEFAULT: '#ed264b', // primary brand red
          dark: '#b91c1c',
          deep: '#cf2f3d',
          orange: '#fe6b00',
        },
        // Neutrals — warm cream ink palette
        cream: {
          DEFAULT: '#fffdfa',
          50: '#fffdf6',
          100: '#fffdfa',
          200: '#f8f7f5',
          300: '#f7f7f2',
          400: '#f5f3ee',
          500: '#f3efe9',
          600: '#edeae2',
          700: '#e2ddd6',
          800: '#d6d1c8',
          900: '#ccc7bf',
        },
        ink: {
          DEFAULT: '#15190d',
          soft: '#24201f',
          dark: '#1a1a1a',
          grey: '#282c32',
          slate: '#758696',
        },
        // Accent
        lime: { DEFAULT: '#d6fd70' },
        blue: { DEFAULT: '#0082f3' },
      },
      fontFamily: {
        sans: ['var(--font-plex-sans)', 'Arial', 'sans-serif'],
        serif: ['var(--font-plex-serif)', 'Arial', 'serif'],
        mono: ['var(--font-plex-mono)', 'monospace'],
        display: ['var(--font-display)', 'Arial', 'sans-serif'],
      },
      fontSize: {
        // Editorial scale matched to the Webflow type tokens
        'display': ['clamp(3rem, 8vw, 7.5rem)', { lineHeight: '0.95', letterSpacing: '-0.03em' }],
        'hero': ['clamp(2.5rem, 6vw, 5.5rem)', { lineHeight: '1.0', letterSpacing: '-0.025em' }],
        'h1': ['clamp(2.25rem, 4.5vw, 4rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h2': ['clamp(1.875rem, 3.5vw, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'h3': ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'h4': ['clamp(1.25rem, 1.8vw, 1.75rem)', { lineHeight: '1.2' }],
        'h5': ['1.25rem', { lineHeight: '1.3' }],
        'h6': ['1.125rem', { lineHeight: '1.35' }],
        'eyebrow': ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.12em' }],
        'lead': ['clamp(1.125rem, 1.5vw, 1.375rem)', { lineHeight: '1.6' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        'body': ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        'caption': ['0.75rem', { lineHeight: '1.5' }],
      },
      maxWidth: {
        'site': '1280px',
        'prose-sm': '65ch',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
