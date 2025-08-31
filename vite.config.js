import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'fs'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const envConfig = JSON.parse(
    fs.readFileSync(`./config/${mode}.json`, 'utf-8')
  )

  return {
    plugins: [
      vue({
        template: {
          compilerOptions: {
            // 👇 Ignora <iconify-icon> como custom element
            isCustomElement: (tag) => tag === 'iconify-icon'
          }
        }
      })
    ],
    define: {
      __API_BASE_URL__: JSON.stringify(envConfig.API_BASE_URL)
    }
  }
})
