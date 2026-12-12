import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Where Flask is. On the Mac: localhost:5001. Inside Docker: the "backend" service
      // (set with API_URL in docker-compose.yml)
      '/api': process.env.API_URL ?? 'http://localhost:5001',
    },
    watch: {
      // Inside Docker on a Mac, Vite does not always notice when a file is saved.
      // Polling means Vite checks the files regularly instead (set in docker-compose.yml)
      usePolling: process.env.VITE_USE_POLLING === 'true',
    },
  },
})
