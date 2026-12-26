import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      { find: 'next/link', replacement: fileURLToPath(new URL('./src/compat/next-link.tsx', import.meta.url)) },
      { find: 'next/image', replacement: fileURLToPath(new URL('./src/compat/next-image.tsx', import.meta.url)) },
      { find: 'next/navigation', replacement: fileURLToPath(new URL('./src/compat/next-navigation.ts', import.meta.url)) },
    ],
  },
})
