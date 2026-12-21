import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/orgos-vendor/',
  plugins: [react()],
})
