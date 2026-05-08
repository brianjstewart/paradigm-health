/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0D1B2A',
        },
        blue: {
          DEFAULT: '#2D6BE4',
          hover:   '#1F54C4',
          active:  '#183FA0',
          disabled:'#9FB8E8',
        },
        steel: {
          DEFAULT: '#6B7A90',
          light:   '#A8B5C7',
          muted:   '#9BA8BC',
        },
        slate: {
          DEFAULT: '#F2F4F7',
        },
        body: {
          DEFAULT: '#2C3440',
        },
        border: {
          light:  '#E8EAF0',
          medium: '#D0D7E3',
        },
        gold: {
          DEFAULT: '#E8A838',
        },
        error: {
          DEFAULT: '#CC3333',
        },
      },
      fontFamily: {
        heading: ['DM Serif Display', 'Georgia', 'Times New Roman', 'serif'],
        body:    ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      fontSize: {
        'h1-desktop': ['52px', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'h1-tablet':  ['40px', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'h1-mobile':  ['28px', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'h2-desktop': ['38px', { lineHeight: '1.2',  letterSpacing: '-0.015em' }],
        'h2-tablet':  ['30px', { lineHeight: '1.2',  letterSpacing: '-0.015em' }],
        'h2-mobile':  ['26px', { lineHeight: '1.2',  letterSpacing: '-0.015em' }],
        'h3':         ['24px', { lineHeight: '1.3',  letterSpacing: '0' }],
        'h3-mobile':  ['22px', { lineHeight: '1.3',  letterSpacing: '0' }],
        'body':       ['17px', { lineHeight: '1.65', letterSpacing: '0' }],
        'body-mobile':['16px', { lineHeight: '1.65', letterSpacing: '0' }],
        'small':      ['13px', { lineHeight: '1.5',  letterSpacing: '0.04em' }],
        'nav-link':   ['15px', { lineHeight: '1',    letterSpacing: '0.01em' }],
        'button':     ['16px', { lineHeight: '1',    letterSpacing: '0.02em' }],
        'label':      ['14px', { lineHeight: '1',    letterSpacing: '0.01em' }],
        'eyebrow':    ['12px', { lineHeight: '1',    letterSpacing: '0.12em' }],
        'credential': ['13px', { lineHeight: '1.5',  letterSpacing: '0.02em' }],
      },
      fontWeight: {
        regular:  '400',
        medium:   '500',
        semibold: '600',
      },
      spacing: {
        '2':  '8px',
        '4':  '16px',
        '6':  '24px',
        '8':  '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
        '32': '128px',
      },
      borderRadius: {
        'sm':   '4px',
        'full': '9999px',
      },
      boxShadow: {
        'focus': '0 0 0 3px rgba(45, 107, 228, 0.15)',
        'none':  'none',
      },
      transitionDuration: {
        '80':  '80ms',
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'standard': 'ease',
        'out':      'ease-out',
        'in-out':   'ease-in-out',
      },
      screens: {
        'sm':  '640px',
        'md':  '768px',
        'lg':  '1024px',
        'xl':  '1280px',
      },
      maxWidth: {
        'layout':  '1200px',
        'reading': '860px',
        'narrow':  '760px',
        'form':    '700px',
      },
    },
  },
  plugins: [],
};
