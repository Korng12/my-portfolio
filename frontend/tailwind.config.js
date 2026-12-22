/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)'],
        serif: ['var(--font-serif)'],
        mono: ['var(--font-mono)']
      },
      colors: {
        background: 'var(--background)',
        surface: 'var(--color-surface)',
        accent: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)'
        },
        'soft-accent': 'var(--color-soft-accent)',
        status: {
          DEFAULT: 'var(--color-status)',
          soft: 'var(--color-status-soft)'
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          tertiary: 'var(--text-tertiary)',
          inverse: 'var(--text-inverse)'
        },
        'color-border': 'var(--color-border)'
      }
    }
  },
  plugins: [],
}
