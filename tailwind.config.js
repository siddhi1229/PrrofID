/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-container': '#FFF1A8',
        'primary': '#685F25',
        'on-primary': '#FFFFFF',
        'on-primary-container': '#776D32',
        'primary-fixed': '#F1E39C',
        'primary-fixed-dim': '#D4C782',
        'surface': '#FFF8F3',
        'surface-bright': '#FFF8F3',
        'surface-dim': '#E1D9CF',
        'surface-container-lowest': '#FFFFFF',
        'surface-container-low': '#FBF2E8',
        'surface-container': '#F5ECE3',
        'surface-container-high': '#F0E7DD',
        'surface-container-highest': '#EAE1D8',
        'surface-variant': '#EAE1D8',
        'on-surface': '#1F1B15',
        'on-surface-variant': '#4A473A',
        'outline': '#7B7768',
        'outline-variant': '#CCC6B5',
        'secondary': '#9B4053',
        'secondary-container': '#FF8FA3',
        'on-secondary': '#FFFFFF',
        'on-secondary-container': '#792539',
        'secondary-fixed': '#FFD9DD',
        'secondary-fixed-dim': '#FFB2BD',
        'tertiary': '#006590',
        'tertiary-container': '#E4F2FF',
        'on-tertiary': '#FFFFFF',
        'on-tertiary-container': '#0074A5',
        'tertiary-fixed': '#C8E6FF',
        'tertiary-fixed-dim': '#88CEFF',
        'error': '#BA1A1A',
        'error-container': '#FFDAD6',
        'on-error': '#FFFFFF',
        'on-error-container': '#93000A',
        'mint': '#7DDFB2',
        'mint-container': '#D5F7E6',
        'sky-blue': '#6EC6FF',
        'purple-accent': '#A78BFA',
        'butter-yellow': '#FFF1A8',
        'warm-cream': '#FFF8D6',
        'coral': '#FF7657',
        'deep-ink': '#29251F'
      },
      fontFamily: {
        headline: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        'sticker': '3px 3px 0 0 #1F1B15',
        'sticker-lg': '5px 5px 0 0 #1F1B15',
        'sticker-xl': '8px 8px 0 0 #1F1B15',
        'sticker-btn': '2px 2px 0 0 #1F1B15',
        'sticker-error': '4px 4px 0 0 #BA1A1A',
        'soft-inner': 'inset 0 -4px 0 0 rgba(0, 0, 0, 0.08)'
      },
      borderRadius: {
        'wobbly': '255px 15px 225px 15px/15px 225px 15px 255px',
        'wobbly-blob': '60% 40% 50% 50% / 40% 40% 60% 60%'
      },
      animation: {
        'float': 'float 3s ease-in-out infinite alternate',
        'spin-slow': 'spin 14s linear infinite',
        'wiggle': 'wiggle 3s ease-in-out infinite alternate',
        'pulse-gentle': 'pulse-gentle 2s ease-in-out infinite',
        'bounce-subtle': 'bounce-subtle 1.5s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px)' },
          '100%': { transform: 'translateY(-8px)' }
        },
        wiggle: {
          '0%': { transform: 'rotate(-2deg)' },
          '100%': { transform: 'rotate(2deg)' }
        },
        'pulse-gentle': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.92', transform: 'scale(1.02)' }
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' }
        }
      }
    },
  },
  plugins: [],
}
