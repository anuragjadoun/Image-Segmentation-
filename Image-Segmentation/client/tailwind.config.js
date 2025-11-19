/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       boxShadow: {
        'custom-red': '0 4px 9px -1px rgba(255, 0, 0, 0.7),0 -4px 9px -1px rgba(255, 0, 200, 0.7)', // red-500
        'custom-blue': '0 4px 6px -1px rgba(59, 130, 246, 0.7)', // blue-500
      },
      colors: {
        neonPink: '#EC4899',
        neonCyan: '#22D3EE',
        neonPurple: '#A855F7',
        dark: '#111827',
      },
      animation: {
        'pulse-neon': 'pulseNeon 1.5s ease-in-out infinite',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': {
            filter:
              'drop-shadow(0 0 5px rgba(236, 72, 153, 0.8)) drop-shadow(0 0 15px rgba(34, 211, 238, 0.4))',
          },
          '50%': {
            filter:
              'drop-shadow(0 0 10px rgba(236, 72, 153, 1)) drop-shadow(0 0 20px rgba(34, 211, 238, 0.6))',
          },
        },
      },
    },
  },
  plugins: [],
}