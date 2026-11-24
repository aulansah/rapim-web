import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'

// In development the Vite server proxies /api to the Go backend, so the
// browser sees one origin and CORS never comes into play.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const target = env.VITE_API_PROXY || 'http://localhost:8080'
  return {
    plugins: [vue()],
    server: { port: 5173, proxy: { '/api': { target, changeOrigin: true } } },
    preview: { port: 4173, proxy: { '/api': { target, changeOrigin: true } } },
    test: { environment: 'jsdom' },
  }
})
