import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The server's CORS origin is this exact port, so fail instead of picking another
  server: { port: 5173, strictPort: true },
})
