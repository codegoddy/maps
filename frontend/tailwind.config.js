/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f97316', // Orange 500
          dark: '#ea580c',    // Orange 600
        },
        secondary: '#fb923c', // Orange 400
        accent: '#ffffff',
        danger: '#ef4444',
        bg: {
          dark: '#000000',
          card: 'rgba(20, 20, 20, 0.6)',
          glass: 'rgba(0, 0, 0, 0.7)',
        },
        text: {
          main: '#ffffff',
          muted: '#a3a3a3',
        },
        glass: {
          border: 'rgba(255, 255, 255, 0.15)',
        },
      },
      fontFamily: {
        main: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'radial-gradient-hero': 'radial-gradient(circle at top right, rgba(249, 115, 22, 0.15) 0%, transparent 40%), radial-gradient(circle at bottom left, rgba(255, 255, 255, 0.05) 0%, transparent 40%)',
      },
      boxShadow: {
        'glow-primary': '0 4px 15px rgba(249, 115, 22, 0.3)',
        'glow-primary-hover': '0 8px 25px rgba(249, 115, 22, 0.5)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out',
      },
    },
  },
  plugins: [],
};
