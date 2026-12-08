import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// для того чтобы подгрузить переменную с базовым
// адресом из .env используем функцию

// .env VITE_API_URL=https://api.yeatwork.ru
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      port: 3000,
      open: true,
      proxy: {
        '/api': {
          target: env.VITE_API_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    // просто полезняшка, чтобы в импортах
    // можно было писать не кучу точек и слэшей,
    // а "красиво" - "@/shared/ui"
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
      },
    },
  }
})
