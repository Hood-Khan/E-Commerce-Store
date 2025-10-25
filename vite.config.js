import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Use PostCSS config (postcss.config.cjs) to load TailwindCSS.
// The `@tailwindcss/vite` package can require `@tailwindcss/postcss` which
// may not be installed in this repository. Relying on PostCSS + tailwindcss
// here avoids that dependency and works with the existing `postcss.config.cjs`.
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
})
