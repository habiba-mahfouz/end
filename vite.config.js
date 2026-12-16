import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    // لما الباك إند يجهز، فعّلي الـ proxy ده (نفس فكرة utils/api.jsx)
    // proxy: {
    //   '/api/v1': { target: 'https://YOUR-BACKEND-URL', changeOrigin: true },
    // },
  },
})
