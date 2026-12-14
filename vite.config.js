import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), '')
  const apiTarget = (env.VITE_API_BASE_URL || 'https://tdxfswzsclkzywqhyebozw6mny0lygvi.lambda-url.ap-south-1.on.aws').replace(/\/+$/, '')

  return {
    plugins: [react(), tailwindcss()],
    server: {
      host: true, // Exposes the server on your local network IP (e.g. 192.168.29.93)
      port: 5174,
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
