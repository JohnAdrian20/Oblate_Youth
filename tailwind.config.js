/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        omiteal: {
          50: '#eef6f8',
          100: '#e7fbff',
          200: '#bcebf3',
          300: '#75d6e6',
          400: '#0ea5c9',
          500: '#17b3c6',
          600: '#0c8fa2',
          700: '#096e7d',
          800: '#06394a',
          900: '#03202b',
          950: '#01131a',
        },
        ominavy: {
          50: '#f0f5fc',
          100: '#e8f0ff',
          200: '#d9e6f0',
          300: '#a3c2e4',
          400: '#5b7594',
          500: '#16325c',
          600: '#0b3d91',
          700: '#023e8a',
          800: '#0b2c5c',
          900: '#12263f',
          950: '#040e1a',
        },
        omigold: {
          50: '#fffbf0',
          100: '#fff6d9',
          200: '#ffebad',
          300: '#ffdf7a',
          400: '#ffcf4a',
          500: '#ffbf00',
          600: '#e8a317',
          700: '#b8790c',
          800: '#8c5908',
        },
        omineutral: {
          bg: '#f8fdfe',
          surface: '#ffffff',
          card: '#ffffff',
          muted: '#eef3f8',
          border: '#d9e6f0',
        }
      },
      fontFamily: {
        sans: ['Poppins', 'var(--font-tamil)', 'Noto Sans Tamil', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'var(--font-tamil)', 'Noto Sans Tamil', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'Noto Sans Tamil Fallback', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '1.75rem',
      },
      boxShadow: {
        'omi': '0 4px 20px -2px rgba(23, 179, 198, 0.12), 0 2px 6px -1px rgba(11, 44, 92, 0.06)',
        'omi-hover': '0 12px 32px -4px rgba(23, 179, 198, 0.2), 0 4px 12px -2px rgba(11, 44, 92, 0.1)',
        'omi-card': '0 2px 12px rgba(11, 44, 92, 0.05)',
      }
    },
  },
  plugins: [],
}
