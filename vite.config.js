import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// In development the site runs at http://localhost:5173/
// When built for GitHub Pages it is served from /PortfolioWebsite/
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  base: command === 'build' ? '/PortfolioWebsite/' : '/',
}))
