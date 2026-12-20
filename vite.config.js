import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import istanbul from 'vite-plugin-istanbul'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    tailwindcss(),
    // Solo se instrumenta el código al compilar para las pruebas E2E (`vite build --mode e2e`).
    mode === 'e2e' &&
      istanbul({
        include: ['src/**/*.js', 'src/**/*.jsx'],
        exclude: [
          'node_modules/**',
          'src/main.jsx',
          'src/mocks/browser.js',
          'src/tests/**',
          'src/**/*.test.js',
          'src/**/*.test.jsx',
        ],
        extension: ['.js', '.jsx'],
        requireEnv: false,
        forceBuildInstrument: true,
      }),
  ],
  build: {
    outDir: mode === 'e2e' ? 'dist-e2e' : 'dist',
    sourcemap: mode === 'e2e',
  },
  server: {
    watch: {
      ignored: ['**/coverage/**', '**/coverage-e2e/**', '**/.nyc_output/**'],
    },
  },
}))
