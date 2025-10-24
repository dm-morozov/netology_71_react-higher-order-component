import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Указываем базовый путь для GitHub Pages
  base: '/netology_71_react-higher-order-component/',
  plugins: [react()],
})
