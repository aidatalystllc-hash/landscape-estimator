import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#6BAF45',
          accent: '#8BC34A',
          charcoal: '#23303D',
          bg: '#F4F5F7',
        },
        greenline: {
          50: '#f0f8e8',
          100: '#d9f0c0',
          200: '#b8e08a',
          300: '#8BC34A',
          400: '#6BAF45',
          500: '#5a9a38',
          600: '#4a7f2d',
          700: '#3a6322',
          800: '#2c4d1a',
          900: '#1e3611',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
        'card-hover': '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
        'card-lg': '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
      },
      backgroundImage: {
        'hero-pattern': "linear-gradient(135deg, #23303D 0%, #2d4a1e 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
