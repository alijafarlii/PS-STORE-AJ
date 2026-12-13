import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: [react()],

  base: mode === 'production' ? '/static/' : '/',

  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
}))