import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' membuat hasil build bisa dibuka dari subfolder mana pun
// (misalnya GitHub Pages di /nama-repo/) maupun dari akar domain.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
  },
})
