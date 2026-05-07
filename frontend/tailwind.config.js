/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // ── CloudPulse Design System ──────────────────────────────────────────
      colors: {
        cp: {
          // Brand
          primary:        '#0EA5E9',
          'primary-dark': '#0284C7',
          'primary-deep': '#0369A1',
          'primary-soft': '#F0F9FF',
          secondary:      '#8B5CF6',
          'secondary-soft':'#F5F3FF',
          tertiary:       '#14B8A6',
          'tertiary-soft':'#F0FDFA',

          // Canvas
          bg:      '#F8FAFC',
          surface: '#FFFFFF',

          // Semantic status
          success: '#22C55E',
          warning: '#EAB308',
          error:   '#EF4444',
          info:    '#0EA5E9',

          // Text hierarchy
          'ink':         '#0F172A',
          'ink-mid':     '#334155',
          'ink-soft':    '#64748B',
          'ink-ghost':   '#94A3B8',

          // Borders
          border:       '#E2E8F0',
          'border-mid': '#CBD5E1',

          // Status chips — healthy
          'healthy-bg':     '#F0FDF4',
          'healthy-text':   '#16A34A',
          'healthy-border': '#BBF7D0',
          // Status chips — degraded
          'degraded-bg':     '#FEFCE8',
          'degraded-text':   '#CA8A04',
          'degraded-border': '#FEF08A',
          // Status chips — down
          'down-bg':     '#FEF2F2',
          'down-text':   '#DC2626',
          'down-border': '#FECACA',
        },
      },

      fontFamily: {
        headline: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        body:     ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono:     ['"Roboto Mono"', 'ui-monospace', 'monospace'],
        sans:     ['"DM Sans"', 'system-ui', 'sans-serif'], // default override
      },

      fontSize: {
        'cp-display':  ['52px', { lineHeight: '1.1',  letterSpacing: '0.025em', fontWeight: '800' }],
        'cp-headline': ['40px', { lineHeight: '1.2',  letterSpacing: '0.015em', fontWeight: '700' }],
        'cp-subhead':  ['28px', { lineHeight: '1.3',  letterSpacing: '0.01em',  fontWeight: '600' }],
        'cp-body-lg':  ['18px', { lineHeight: '1.6' }],
        'cp-body':     ['16px', { lineHeight: '1.6' }],
        'cp-body-sm':  ['14px', { lineHeight: '1.5' }],
        'cp-caption':  ['12px', { lineHeight: '1.4',  letterSpacing: '0.01em',  fontWeight: '500' }],
        'cp-overline': ['11px', { lineHeight: '1.2',  letterSpacing: '0.1em',   fontWeight: '700' }],
        'cp-code':     ['14px', { lineHeight: '1.5' }],
      },

      borderRadius: {
        'cp-none': '0px',
        'cp-sm':   '4px',
        'cp-md':   '8px',
        'cp-lg':   '12px',
        'cp-xl':   '20px',
        'cp-full': '9999px',
      },

      boxShadow: {
        'cp-subtle':  '0 1px 3px rgba(15,23,42,0.04), 0 1px 2px rgba(15,23,42,0.03)',
        'cp-medium':  '0 4px 8px -2px rgba(15,23,42,0.06), 0 2px 4px -2px rgba(15,23,42,0.04)',
        'cp-large':   '0 12px 20px -4px rgba(15,23,42,0.07), 0 4px 8px -4px rgba(15,23,42,0.03)',
        'cp-overlay': '0 16px 32px -6px rgba(15,23,42,0.10), 0 6px 12px -4px rgba(15,23,42,0.05)',
        'cp-glow':    '0 0 20px rgba(14,165,233,0.15)',
      },

      ringColor: {
        'cp-primary': 'rgba(14,165,233,0.12)',
      },
    },
  },
  plugins: [],
}
