import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const host = '127.0.0.1'
  const port = 5174
  console.log(`[VITE] Starting dev server on http://${host}:${port} (mode=${mode})`)

  return {
    plugins: [react()],
    server: {
      host,
      port,
      strictPort: true,
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:4000',
          changeOrigin: true
        }
      }
    }
  }
})
