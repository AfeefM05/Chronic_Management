import type { Config } from 'tailwindcss'

// In Tailwind v4, most theme config is handled via @theme in globals.css.
// This file only controls content scanning and dark mode strategy.
const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}

export default config
