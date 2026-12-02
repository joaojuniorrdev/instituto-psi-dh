import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH é definido pelo workflow do GitHub Pages
// (ex.: "/instituto-psi-dh/" ou "/" com domínio próprio).
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
