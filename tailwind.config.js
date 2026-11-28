// Slate shades read from CSS variables (see src/index.css) so every existing
// bg-slate-* / text-slate-* / border-slate-* flips with the theme without touching components.
const slateVar = (shade) => `rgb(var(--slate-${shade}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        slate: Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((s) => [s, slateVar(s)])),
      },
    },
  },
  plugins: [],
}
