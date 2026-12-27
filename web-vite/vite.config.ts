import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { assertBuildEnv, siteUrlInPublicFiles } from './build-env.ts'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), 'VITE_')
  if (command === 'build') assertBuildEnv(env)

  return {
    plugins: [react(), tailwindcss(), siteUrlInPublicFiles(env.VITE_SITE_URL ?? '')],
    resolve: {
      alias: [
        { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
        { find: 'next/link', replacement: fileURLToPath(new URL('./src/compat/next-link.tsx', import.meta.url)) },
        { find: 'next/image', replacement: fileURLToPath(new URL('./src/compat/next-image.tsx', import.meta.url)) },
        { find: 'next/navigation', replacement: fileURLToPath(new URL('./src/compat/next-navigation.ts', import.meta.url)) },
      ],
    },
  }
})
