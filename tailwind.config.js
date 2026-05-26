/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'linear-gradient(135deg, #7c3aed 0%, #4facfe 100%)',
        secondary: 'linear-gradient(135deg, #0684ff 0%, #12d0da 100%)',
        accent: '#8CE99A',
        muted: '#F1F3F5',
        destructive: '#EF4444',
        gradient: {
          purple: 'linear-gradient(135deg, #7c3aed 0%, #4facfe 100%)',
          cyan: 'linear-gradient(135deg, #0684ff 0%, #12d0da 100%)',
        },
      },
      animation: {
        'gradient-shift': 'gradient-shift 5s ease infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'neon': 'neon 3s ease-in-out infinite alternate',
      },
      keyframes: {
        'gradient-shift': {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
        'shimmer': {
          '0%': { transform: 'translateX(-100%) rotate(45deg)' },
          '100%': { transform: 'translateX(100%) rotate(45deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(124, 58, 237, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(124, 58, 237, 0)' },
        },
        'float': {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        'neon': {
          '0%': { textShadow: '0 0 5px rgba(6, 132, 218, 0.5)' },
          '100%': { textShadow: '0 0 15px rgba(6, 132, 218, 1)' },
        },
      },
      boxShadow: {
        glow: '0 0 10px rgba(124, 58, 237, 0.3)',
        'glow-lg': '0 0 20px rgba(124, 58, 237, 0.5)',
        neon: '0 0 30px rgba(6, 132, 218, 0.6)',
      },
      backdropBlur: {
        '7xl': 'blur(14rem)',
      },
    },
  },
  plugins: [],
};