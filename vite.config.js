import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Configure base path for GitHub Pages deployment
  // 
  // IMPORTANT: Update this to match your repository name!
  // 
  // For root domain (username.github.io): use base: '/'
  // For subdirectory (username.github.io/repo-name): use base: '/repo-name/'
  // 
  // Examples:
  // - Repo: github.com/john/life-dashboard → base: '/life-dashboard/'
  // - Repo: github.com/john/john.github.io → base: '/'
  // - Custom domain → base: '/'
  //
  // Default is '/' which works for root domain deployments
  base: '/',
})
