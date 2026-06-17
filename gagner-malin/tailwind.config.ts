import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#f7f4ee',
        surface: '#fcfaf6',
        text: '#101522',
        muted: '#666b76',
        accent: '#c57a1f',
        accent2: '#0f1628',
      }
    },
  },
  plugins: [],
}
export default config
