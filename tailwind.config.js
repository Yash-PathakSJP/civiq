export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: 'rgb(var(--civiq-navy) / <alpha-value>)',
          dark: 'rgb(var(--civiq-navy-dark) / <alpha-value>)',
          light: 'rgb(var(--civiq-navy-light) / <alpha-value>)',
        },
        teal: {
          DEFAULT: 'rgb(var(--civiq-teal) / <alpha-value>)',
          dark: 'rgb(var(--civiq-teal-dark) / <alpha-value>)',
          light: 'rgb(var(--civiq-teal-light) / <alpha-value>)',
          tint: 'rgb(var(--civiq-teal-tint) / <alpha-value>)',
        },
        mist: { DEFAULT: 'rgb(var(--civiq-mist) / <alpha-value>)' },
        secondary: { DEFAULT: 'rgb(var(--civiq-secondary) / <alpha-value>)' },
        line: { DEFAULT: 'rgb(var(--civiq-border) / <alpha-value>)' },
        surface: { DEFAULT: 'rgb(var(--civiq-white) / <alpha-value>)' },
        amber: {
          DEFAULT: 'rgb(var(--civiq-amber) / <alpha-value>)',
          dark: 'rgb(var(--civiq-amber-dark) / <alpha-value>)',
          tint: 'rgb(var(--civiq-amber-tint) / <alpha-value>)',
        },
        risk: {
          DEFAULT: 'rgb(var(--civiq-risk) / <alpha-value>)',
          dark: 'rgb(var(--civiq-risk-dark) / <alpha-value>)',
          tint: 'rgb(var(--civiq-risk-tint) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        landing: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        login: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        dash: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.05', letterSpacing: '-0.045em' }],
        title: ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.035em' }],
        heading: ['1.5rem', { lineHeight: '1.25', letterSpacing: '-0.025em' }],
        body: ['1rem', { lineHeight: '1.65' }],
        small: ['0.875rem', { lineHeight: '1.5' }],
        label: ['0.75rem', { lineHeight: '1.4', letterSpacing: '0.06em' }],
      },
      borderRadius: { card: 'var(--radius-card)' },
      boxShadow: { card: 'var(--shadow-card)' },
      spacing: {
        rhythm: 'var(--space-rhythm)',
        'rhythm-2': 'calc(var(--space-rhythm) * 2)',
        'rhythm-3': 'calc(var(--space-rhythm) * 3)',
      },
    },
  },
}
