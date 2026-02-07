/**
 * ============================================
 * TAILWIND PRESET — Indian Earth Design Language
 * ============================================
 *
 * Usage in your tailwind.config.js:
 *
 *   const designPreset = require('./path/to/tailwind.preset.js');
 *
 *   module.exports = {
 *     presets: [designPreset],
 *     content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
 *     // your overrides...
 *   }
 *
 * Or with ES modules:
 *
 *   import designPreset from './path/to/tailwind.preset.js';
 *
 *   export default {
 *     presets: [designPreset],
 *     content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
 *   }
 *
 * ============================================
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {

      /* ----------------------------------------
         COLORS
         ---------------------------------------- */
      colors: {
        // Backgrounds & Surfaces
        bg: {
          DEFAULT: '#faf6f0',
          alt:     '#f5efe5',
        },
        surface: {
          DEFAULT: '#ffffff',
          hover:   '#fdf9f4',
        },
        border: {
          DEFAULT: '#ede4d5',
          strong:  '#d4c5a9',
          subtle:  '#f0ebe2',
        },

        // Earth text scale
        earth: {
          50:  '#faf6f0',
          100: '#f5efe5',
          200: '#ede4d5',
          300: '#d4c5a9',
          400: '#c4a67d',
          500: '#8b7560',
          600: '#6b5443',
          700: '#3d2b1f',
          800: '#2a1f17',
          900: '#1a120c',
          950: '#0f0a06',
        },

        // Accent — Terracotta
        terracotta: {
          50:  '#fce8e4',
          100: '#f8cfc8',
          200: '#e9a89c',
          300: '#d4857a',
          400: '#d46350',
          500: '#c2452d',
          600: '#a83a26',
          700: '#8a2f1f',
          800: '#6a2418',
          900: '#3a1a12',
        },

        // Secondary — Forest Green
        forest: {
          50:  '#e4f0ec',
          100: '#c2ddd4',
          200: '#8bbfaf',
          300: '#5a9e8a',
          400: '#3d9e82',
          500: '#1a5c4c',
          600: '#14483b',
          700: '#0f362d',
          800: '#0a241e',
          900: '#051210',
        },

        // Tertiary — Warm Sand
        sand: {
          50:  '#faf6f0',
          100: '#f5efe5',
          200: '#ede4d5',
          300: '#d4c5a9',
          400: '#c4a67d',
          500: '#a8895e',
          600: '#8b6d45',
          700: '#6e5535',
          800: '#503d26',
          900: '#332617',
        },
      },


      /* ----------------------------------------
         TYPOGRAPHY
         ---------------------------------------- */
      fontFamily: {
        serif: ['Libre Baskerville', 'Georgia', 'Times New Roman', 'serif'],
        sans:  ['IBM Plex Sans', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono:  ['IBM Plex Mono', 'Consolas', 'Courier New', 'monospace'],
      },

      fontSize: {
        'xs':   ['0.75rem',  { lineHeight: '1.5' }],
        'sm':   ['0.875rem', { lineHeight: '1.5' }],
        'base': ['1rem',     { lineHeight: '1.6' }],
        'lg':   ['1.125rem', { lineHeight: '1.6' }],
        'xl':   ['1.25rem',  { lineHeight: '1.4' }],
        '2xl':  ['1.5rem',   { lineHeight: '1.4' }],
        '3xl':  ['1.875rem', { lineHeight: '1.2' }],
        '4xl':  ['2.25rem',  { lineHeight: '1.2' }],
        '5xl':  ['3rem',     { lineHeight: '1.1' }],
      },

      letterSpacing: {
        tighter: '-0.02em',
        tight:   '-0.01em',
        normal:  '0',
        wide:    '0.05em',
        wider:   '0.1em',
        widest:  '0.15em',
      },


      /* ----------------------------------------
         SPACING
         ---------------------------------------- */
      maxWidth: {
        reading: '680px',
        content: '980px',
        page:    '1200px',
      },


      /* ----------------------------------------
         BORDERS
         ---------------------------------------- */
      borderRadius: {
        sm:   '4px',
        DEFAULT: '6px',
        md:   '6px',
        lg:   '8px',
        xl:   '12px',
        full: '9999px',
      },


      /* ----------------------------------------
         SHADOWS
         ---------------------------------------- */
      boxShadow: {
        sm:  '0 1px 2px rgba(61, 43, 31, 0.04)',
        DEFAULT: '0 2px 8px rgba(61, 43, 31, 0.06)',
        md:  '0 2px 8px rgba(61, 43, 31, 0.06)',
        lg:  '0 4px 16px rgba(61, 43, 31, 0.08)',
        xl:  '0 8px 32px rgba(61, 43, 31, 0.10)',
      },


      /* ----------------------------------------
         TRANSITIONS
         ---------------------------------------- */
      transitionDuration: {
        fast: '150ms',
        base: '200ms',
        slow: '300ms',
      },
    },
  },
}
