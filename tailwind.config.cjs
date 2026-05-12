/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        elevated: 'rgb(var(--color-elevated) / <alpha-value>)',
        line: 'rgb(var(--color-line) / <alpha-value>)',
        soft: 'rgb(var(--color-soft) / <alpha-value>)',
        electric: 'rgb(var(--color-electric) / <alpha-value>)',
        violet: 'rgb(var(--color-violet) / <alpha-value>)',
        neon: 'rgb(var(--color-neon) / <alpha-value>)',
        gold: 'rgb(var(--color-gold) / <alpha-value>)'
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Consolas', 'monospace']
      },
      boxShadow: {
        glow: '0 0 46px rgb(var(--color-electric) / 0.22)',
        gold: '0 16px 48px rgb(var(--color-gold) / 0.12)'
      },
      backgroundImage: {
        mesh:
          'radial-gradient(circle at 20% 10%, rgb(var(--color-electric) / 0.2), transparent 28%), radial-gradient(circle at 80% 20%, rgb(var(--color-violet) / 0.18), transparent 30%), radial-gradient(circle at 54% 86%, rgb(var(--color-neon) / 0.08), transparent 32%)'
      }
    }
  },
  plugins: []
};
