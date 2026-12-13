import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Loads .env, .env.local, .env.[mode]... from the project root.
  // The '' prefix loads ALL variables, not only those starting with VITE_.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    server: {
      proxy: {
        '/api': {
          target: env.VITE_API_URL,
          changeOrigin: true,
          secure: false,
          // Strip the /api prefix: /api/countries/v5/... -> /countries/v5/...
          rewrite: (path) => path.replace(/^\/api/, ''),
          // Added server-side by the proxy: the key never reaches the browser.
          headers: {
            Authorization: `Bearer ${env.API_KEY}`,
          },
        },
      },
    },
    plugins: [
      vue(),
      tailwindcss(),
      vueDevTools(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
