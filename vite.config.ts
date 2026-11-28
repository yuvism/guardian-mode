import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`        -> GitHub Pages build (served from /guardian-mode/)
// `npm run build:single` -> one self-contained HTML file in dist-single/
export default defineConfig(({ mode }) => {
  const single = mode === 'single'
  return {
    base: single ? './' : '/guardian-mode/',
    plugins: [react(), tailwindcss(), ...(single ? [viteSingleFile()] : [])],
    build: { outDir: single ? 'dist-single' : 'dist' },
  }
})
