/*********************************************
 * Ρύθμιση Tailwind CSS για το έργο (React/Vite)
 *********************************************/
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A84FF', // iOS blue
          dark: '#0A84FF'
        },
        surface: {
          light: 'rgba(255,255,255,0.65)',
          dark: 'rgba(17,24,39,0.55)'
        }
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem'
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(0,0,0,0.08)',
        depth: '0 10px 30px rgba(0,0,0,0.12)'
      },
      backdropBlur: {
        xl: '24px'
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
}
