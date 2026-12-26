import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths let the build run from any address or sub-folder.
  base: './',
  plugins: [react()],
})
