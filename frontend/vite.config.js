import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path' // <-- Import the 'path' module

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // This sets '@' to point to the 'src' folder
      // eslint-disable-next-line no-undef
      '@': path.resolve(__dirname, './src'),
    }
  }
})

