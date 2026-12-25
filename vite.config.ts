import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths let the build run from any address or sub-folder.
  base: './',
  // three.js is loaded on its own, after the text is on screen.
  build: { chunkSizeWarningLimit: 700 },
  plugins: [react(), tailwindcss()],
})
