import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

const projectRoot = import.meta.dirname

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(projectRoot, 'index.html'),
        reactBased: resolve(projectRoot, 'react-based/index.html'),
        pureJs: resolve(projectRoot, 'pure-js/index.html'),
      },
    },
  },
})
