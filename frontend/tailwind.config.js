/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      colors: {
        brand: {
          textPrimary: '#1a1a1a',
          textSecondary: '#2a2a2a',
          textTertiary: '#ffffff',
          surfaceBase: '#ffffff', // Adjusted for contrast with dark text
          surfaceDark: '#000000',
          surfaceStrong: '#f4f9eb',
          borderDefault: '#e5e7eb'
        }
      },
      borderRadius: {
        'brand-xs': '10px',
        'brand-sm': '50px',
        'brand-md': '9999px',
      },
      boxShadow: {
        'brand-1': 'rgba(0, 0, 0, 0.3) 0px 4px 20px 0px',
        'brand-2': 'rgba(0, 0, 0, 0.9) 1px 1px 2px 0px',
      },
      transitionDuration: {
        'instant': '150ms',
        'fast': '250ms',
        'normal': '300ms',
      }
    },
  },
  plugins: [],
}
