import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontSize: {
        'fruit-5xl': 'clamp(1.2rem, 2.45vw + 2.04rem, 3.4rem)'
      }
    },
  },
  plugins: [],
} satisfies Config

