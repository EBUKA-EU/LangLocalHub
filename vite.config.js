import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    // The tests replace fetch, so this address is never contacted
    env: { VITE_API_URL: 'http://api.test' },
  },
})
