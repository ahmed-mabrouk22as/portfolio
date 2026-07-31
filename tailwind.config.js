/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        'bg-base': 'var(--color-bg-base)',
        'bg-raised': 'var(--color-bg-raised)',
        'bg-overlay': 'var(--color-bg-overlay)',
        'text-primary': 'var(--color-text-primary)',
        'text-muted': 'var(--color-text-muted)',
        'signal': 'var(--color-signal)',
        'signal-glow': 'var(--color-signal-glow)',
        'data': 'var(--color-data)',
        'border-custom': 'var(--color-border)',
        'success': 'var(--color-success)',
        'danger': 'var(--color-danger)',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['IBM Plex Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.02em',
        tight: '-0.01em',
        wide: '+0.06em',
      },
      boxShadow: {
        'signal-glow': '0 0 30px rgba(232, 169, 76, 0.18)',
        'signal-glow-lg': '0 0 50px rgba(232, 169, 76, 0.28)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
