
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/demo1/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})
