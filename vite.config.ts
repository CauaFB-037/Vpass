import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite' // 1. Adicionado o import do Tailwind

// https://vite.dev/config/
export default defineConfig({
  base: '/Vpass/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(), // 2. Adicionado o Tailwind na lista de plugins
  ],
})