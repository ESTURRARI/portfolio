import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// "base" é o nome do repositório, para funcionar no GitHub Pages
export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
})
