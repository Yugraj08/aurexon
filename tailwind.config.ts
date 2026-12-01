import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: {
          base: '#050506',
          fold: '#0E0C0A',
          elevated: '#14110E',
        },
        gold: {
          primary: '#E5C39C',
          bronze: '#B8895A',
          starlight: '#FFF8EE',
        },
        ink: {
          primary: '#F5F2ED',
          secondary: '#9E9890',
          muted: '#635E58',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      spacing: {
        '3xs': 'var(--space-3xs)',
        '2xs': 'var(--space-2xs)',
        xs: 'var(--space-xs)',
        sm: 'var(--space-sm)',
        md: 'var(--space-md)',
        lg: 'var(--space-lg)',
        xl: 'var(--space-xl)',
        '2xl': 'var(--space-2xl)',
        '3xl': 'var(--space-3xl)',
        '4xl': 'var(--space-4xl)',
      },
      borderColor: {
        hairline: 'rgba(229, 195, 156, 0.14)',
        'hairline-active': 'rgba(229, 195, 156, 0.45)',
      },
      maxWidth: {
        platform: 'var(--container-max)',
      },
    },
  },
  plugins: [],
};

export default config;
