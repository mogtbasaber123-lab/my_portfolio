/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#FAF9F6',
        surface: {
          DEFAULT: '#FFFFFF',
          light: '#F4F2EE',
          warm: '#FAF3EC',
          card: '#F8F6F2',
        },
        cardBg: '#FFFFFF',
        primary: {
          DEFAULT: '#FF6B00',
          hover: '#E55F00',
          light: '#FFF0E5',
        },
        secondary: '#18181B',
        accent: {
          DEFAULT: '#FF6B00',
          orange: '#FF6B00',
          light: '#FFECE0',
        },
        textPrimary: '#18181B',
        textSecondary: '#52525B',
        textMuted: '#94A3B8',
        borderLight: '#E8E5E0',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        card: '0 8px 30px -5px rgba(0, 0, 0, 0.04)',
        glow: '0 0 25px rgba(255, 107, 0, 0.25)',
      },
      backgroundImage: {
        'orange-gradient': 'linear-gradient(135deg, #FF6B00 0%, #FF8533 100%)',
        'warm-gradient': 'linear-gradient(135deg, #FAF3EC 0%, #FFF8F2 100%)',
      }
    },
  },
  plugins: [],
}
