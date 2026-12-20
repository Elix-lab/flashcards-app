/*
 * Configuración de Vite (el servidor de desarrollo y el bundler del frontend).
 * Se levanta con `npm run dev` en http://localhost:5173.
 */
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // react(): soporte para JSX y recarga en caliente.
  // tailwindcss(): procesa las clases de Tailwind v4 (se configura desde src/index.css, no hay tailwind.config).
  plugins: [react(),tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // En desarrollo, cualquier fetch a /api/... se reenvía al backend en el puerto 8080.
    // Por eso el frontend usa rutas relativas (API_URL = "/api") y no hay problemas de CORS ni de cookies.
    // En producción Vercel hace lo mismo con los "rewrites" de vercel.json.
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
