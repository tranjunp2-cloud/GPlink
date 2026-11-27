/**
 * GPLink Design System — Tailwind CSS theme · v1.1 (Tailwind 3.4+)
 * Same values as tokens.css / tokens.json. Slate, amber, emerald and red use
 * Tailwind's default palettes, which match the spec exactly.
 *
 * Usage: bg-action hover:bg-action-hover · text-ink-secondary · border-line
 *        bg-info-soft text-info-ink · rounded-md · shadow-card · text-h2
 */
const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx,html}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#F3F7FE',
          100: '#E8EEFA',
          200: '#CFDBF2',
          300: '#ABBEE2',
          400: '#7F98C9',
          500: '#5975AC',
          600: '#3D588E',
          700: '#263E6E',
          800: '#0F254A',
          900: '#0B1B3D',
          950: '#040E27',
          DEFAULT: '#0B1B3D',
          hover: '#0F254A',
        },
        clinical: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#00308F',
          800: '#002A7D',
          900: '#00225F',
          DEFAULT: '#00308F',
          hover: '#002A7D',
          active: '#00225F',
        },
        action: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#F97316',
          500: '#FA541C',
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
          900: '#7C2D12',
          DEFAULT: '#FA541C',
          hover: '#EA580C',
          active: '#C2410C',
          soft: '#FFF7ED',
          ink: '#C2410C',
          strong: '#C2410C',
          'on-dark': '#F97316',
          danger: '#991B1B',
          'danger-hover': '#7F1D1D',
        },
        canvas: '#F8FAFC',
        surface: {
          DEFAULT: '#FFFFFF',
          partner: '#EFF6FF',
          sunken: '#F1F5F9',
          inverse: '#0B1B3D',
          scrim: 'rgba(11,27,61,0.48)',
        },
        ink: {
          DEFAULT: '#1E293B',
          heading: '#0B1B3D',
          secondary: '#64748B',
          muted: '#94A3B8',
          inverse: '#FFFFFF',
          link: '#00308F',
        },
        line: {
          DEFAULT: '#E2E8F0',
          strong: '#CBD5E1',
          input: '#64748B',
          focus: '#00308F',
          qr: '#0B1B3D',
        },
        warning: {
          DEFAULT: '#F59E0B',
          soft: '#FEF3C7',
          border: '#FDE68A',
          ink: '#92400E',
          on: '#0B1B3D',
        },
        info: {
          DEFAULT: '#2563EB',
          soft: '#DBEAFE',
          border: '#BFDBFE',
          ink: '#002A7D',
          on: '#FFFFFF',
        },
        success: {
          DEFAULT: '#10B981',
          soft: '#D1FAE5',
          border: '#A7F3D0',
          ink: '#065F46',
          on: '#0B1B3D',
        },
        critical: {
          DEFAULT: '#EF4444',
          soft: '#FEE2E2',
          border: '#FECACA',
          ink: '#991B1B',
          on: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Public Sans"', ...defaultTheme.fontFamily.sans],
      },
      // Breakpoints: Tailwind's defaults (sm 640 · md 768 · lg 1024 · xl 1280) match the spec, so screens is not overridden.
      fontSize: {
        display: ['clamp(2.25rem, 1.95rem + 1.2vw, 2.75rem)', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        h1: ['clamp(1.5rem, 1.375rem + 0.5vw, 1.75rem)', { lineHeight: '1.3', letterSpacing: '-0.015em', fontWeight: '600' }],
        h2: ['clamp(1.125rem, 1.0625rem + 0.25vw, 1.25rem)', { lineHeight: '1.4', letterSpacing: '-0.01em', fontWeight: '600' }],
        body: ['clamp(0.875rem, 0.84375rem + 0.125vw, 0.9375rem)', { lineHeight: '1.5' }],
        caption: ['0.75rem', { lineHeight: '1.4', fontWeight: '500' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'body-lg': ['0.9375rem', { lineHeight: '1.5' }],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        full: '9999px',
      },
      boxShadow: {
        xs: '0 1px 2px 0 rgba(11,27,61,0.06)',
        card: '0 1px 2px 0 rgba(11,27,61,0.04), 0 2px 8px 0 rgba(11,27,61,0.06)',
        raised: '0 4px 8px -2px rgba(11,27,61,0.08), 0 12px 24px -6px rgba(11,27,61,0.14)',
        overlay: '0 24px 48px -12px rgba(11,27,61,0.28)',
        cta: '0 1px 2px 0 rgba(194,65,12,0.20), 0 4px 12px -2px rgba(250,84,28,0.35)',
        focus: '0 0 0 2px #FFFFFF, 0 0 0 4px #00308F',
      },
      transitionDuration: {
        fast: '120ms',
        base: '200ms',
      },
      zIndex: {
        sticky: '20',
        dropdown: '30',
        overlay: '40',
        modal: '50',
        toast: '60',
      },
      spacing: {
        'control-sm': '36px',
        'control-md': '44px',
        'control-lg': '52px',
      },
      maxWidth: {
        container: '1200px',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
};
