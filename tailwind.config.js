/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist Variable', 'system-ui', 'sans-serif'],
        display: ['Geist Variable', 'system-ui', 'sans-serif'],
      },
      borderRadius: { lg: '4px', xl: '6px', '2xl': '8px' },
      colors: {
        brand: { DEFAULT: '#ff4a1c', text: '#b32a05' },
        ink: '#0d0d0d',
        paper: '#ebe8e1',
        gallery: {
          bg: 'var(--gallery-bg)',
          surface: 'var(--gallery-surface)',
          elevated: 'var(--gallery-elevated)',
          line: 'var(--gallery-line)',
          ink: 'var(--gallery-ink)',
        },
        shell: { muted: 'var(--shell-muted)', subtle: 'var(--shell-subtle)' },
      },
    },
  },
  plugins: [],
}
