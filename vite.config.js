
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/golden-petal-resort/',
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})
