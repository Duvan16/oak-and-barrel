/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * OAK & BARREL — TAILWIND CSS CONFIGURATION
 * Premium Dining Experience Design System
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * This configuration extends Tailwind CSS with Oak & Barrel's design tokens.
 * Copy this file to your project root and adjust paths as needed.
 */

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,vue,svelte,astro}',
    './components/**/*.{js,ts,jsx,tsx,vue,svelte}',
    './pages/**/*.{js,ts,jsx,tsx,vue,svelte,astro}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],

  darkMode: ['class', '[data-theme="dark"]'],

  theme: {
    extend: {
      /* ═══════════════════════════════════════════════════════════════════════
       * COLORS
       * ═══════════════════════════════════════════════════════════════════════ */
      colors: {
        // Primary: Forest & Oak
        forest: {
          50: '#f0f5f0',
          100: '#d4e5d4',
          200: '#a3bfa3',
          300: '#7a9a7a',
          400: '#5a7a5a',
          500: '#3d5a3d',
          600: '#2f442f',
          700: '#243324',
          800: '#1a261a',
          850: '#151f15',
          900: '#111a11',
          950: '#0a0f0a',
        },

        // Accent: Copper & Amber
        copper: {
          50: '#fdf5ed',
          100: '#f8e0cc',
          200: '#f0c5a0',
          300: '#e4a56a',
          400: '#d4854a',
          500: '#c4652a', // Primary accent
          600: '#994d1a',
          700: '#7a3d14',
          800: '#5c2e0f',
          900: '#3d1f0a',
        },

        // Neutral: Cream & Stone
        cream: {
          50: '#fdfcfa',
          100: '#f5f1ec',
          200: '#e8e2dc',
          300: '#d4ccc6',
          400: '#b8b0aa',
          500: '#99918c',
          600: '#7a7370',
          700: '#5c5550',
          800: '#3d3833',
          900: '#2a2622',
          950: '#1a1816',
        },
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * TYPOGRAPHY
       * ═══════════════════════════════════════════════════════════════════════ */
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'Times New Roman', 'serif'],
        body: ['Source Serif 4', 'Georgia', 'serif'],
        ui: ['DM Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },

      fontSize: {
        xs: ['0.64rem', { lineHeight: '1.5' }],      // 10.24px
        sm: ['0.8rem', { lineHeight: '1.5' }],       // 12.8px
        base: ['1rem', { lineHeight: '1.625' }],     // 16px
        lg: ['1.25rem', { lineHeight: '1.5' }],      // 20px
        xl: ['1.563rem', { lineHeight: '1.3' }],     // 25px
        '2xl': ['1.953rem', { lineHeight: '1.3' }],  // 31.25px
        '3xl': ['2.441rem', { lineHeight: '1.2' }],  // 39px
        '4xl': ['3.052rem', { lineHeight: '1.15' }], // 48.8px
        '5xl': ['3.815rem', { lineHeight: '1.1' }],  // 61px
        '6xl': ['4.768rem', { lineHeight: '1.05' }], // 76.3px
        '7xl': ['5.96rem', { lineHeight: '1' }],     // 95.4px
      },

      letterSpacing: {
        tighter: '-0.03em',
        tight: '-0.015em',
        normal: '0',
        wide: '0.025em',
        wider: '0.05em',
        widest: '0.1em',
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * SPACING
       * ═══════════════════════════════════════════════════════════════════════ */
      spacing: {
        '0.5': '0.125rem',
        '1.5': '0.375rem',
        '2.5': '0.625rem',
        '3.5': '0.875rem',
        '4.5': '1.125rem',
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * CONTAINER
       * ═══════════════════════════════════════════════════════════════════════ */
      container: {
        center: true,
        padding: {
          DEFAULT: '1.5rem',
          sm: '2rem',
          lg: '3rem',
          xl: '4rem',
        },
      },

      maxWidth: {
        '8xl': '90rem', // 1440px
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * BORDER RADIUS
       * ═══════════════════════════════════════════════════════════════════════ */
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.5rem',
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * SHADOWS
       * ═══════════════════════════════════════════════════════════════════════ */
      boxShadow: {
        xs: '0 1px 2px rgba(26, 20, 16, 0.05)',
        sm: '0 1px 3px rgba(26, 20, 16, 0.08), 0 1px 2px rgba(26, 20, 16, 0.06)',
        DEFAULT: '0 4px 6px rgba(26, 20, 16, 0.07), 0 2px 4px rgba(26, 20, 16, 0.06)',
        md: '0 4px 6px rgba(26, 20, 16, 0.07), 0 2px 4px rgba(26, 20, 16, 0.06)',
        lg: '0 10px 15px rgba(26, 20, 16, 0.08), 0 4px 6px rgba(26, 20, 16, 0.05)',
        xl: '0 20px 25px rgba(26, 20, 16, 0.10), 0 8px 10px rgba(26, 20, 16, 0.06)',
        '2xl': '0 25px 50px rgba(26, 20, 16, 0.18)',
        'glow-copper': '0 0 20px rgba(196, 101, 42, 0.3), 0 0 40px rgba(196, 101, 42, 0.15)',
        'glow-copper-lg': '0 0 30px rgba(196, 101, 42, 0.4), 0 0 60px rgba(196, 101, 42, 0.2)',
        inner: 'inset 0 2px 4px rgba(26, 20, 16, 0.06)',
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * TRANSITIONS
       * ═══════════════════════════════════════════════════════════════════════ */
      transitionDuration: {
        DEFAULT: '200ms',
        fast: '100ms',
        slow: '300ms',
        slower: '500ms',
        slowest: '700ms',
      },

      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
        in: 'cubic-bezier(0.4, 0, 1, 1)',
        out: 'cubic-bezier(0, 0, 0.2, 1)',
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        dramatic: 'cubic-bezier(0.6, 0, 0.1, 1)',
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * ANIMATIONS
       * ═══════════════════════════════════════════════════════════════════════ */
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'slide-down': 'slideDown 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.3s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(196, 101, 42, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(196, 101, 42, 0.5)' },
        },
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * Z-INDEX
       * ═══════════════════════════════════════════════════════════════════════ */
      zIndex: {
        below: '-1',
        dropdown: '100',
        sticky: '200',
        overlay: '300',
        modal: '400',
        popover: '500',
        tooltip: '600',
        toast: '700',
        max: '9999',
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * BACKGROUND IMAGE
       * ═══════════════════════════════════════════════════════════════════════ */
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(180deg, rgba(10, 15, 10, 0) 0%, rgba(10, 15, 10, 0.8) 100%)',
        'card-gradient': 'linear-gradient(180deg, transparent 0%, rgba(10, 15, 10, 0.9) 100%)',
        'copper-glow': 'radial-gradient(ellipse at 50% 50%, rgba(196, 101, 42, 0.15) 0%, transparent 70%)',
      },

      /* ═══════════════════════════════════════════════════════════════════════
       * ASPECT RATIO
       * ═══════════════════════════════════════════════════════════════════════ */
      aspectRatio: {
        '4/3': '4 / 3',
        '3/2': '3 / 2',
        '2/3': '2 / 3',
        '9/16': '9 / 16',
      },
    },
  },

  plugins: [
    // Add plugins as needed:
    // require('@tailwindcss/typography'),
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/aspect-ratio'),
    // require('@tailwindcss/container-queries'),
  ],
};
