import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import { visualizer } from 'rollup-plugin-visualizer'
import { defineConfig } from 'vite'

const enableBundleAnalysis = process.env.ANALYZE === 'true'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    ...(enableBundleAnalysis
      ? [
          visualizer({
            filename: 'dist/stats.html',
            gzipSize: true,
            brotliSize: true,
            open: false,
          }),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  build: {
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 700,
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/js/[name]-[hash].js',
        chunkFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: ({ names }) => resolveAssetFileName(names?.[0] ?? ''),
        manualChunks: resolveManualChunk,
      },
    },
  },
})

function resolveManualChunk(id: string) {
  if (!id.includes('node_modules')) {
    return undefined
  }

  if (id.includes('/react/') || id.includes('/react-dom/')) {
    return 'react-core'
  }

  if (id.includes('/react-router/')) {
    return 'router'
  }

  if (id.includes('/@tanstack/react-table/')) {
    return 'table'
  }

  if (id.includes('/@tanstack/')) {
    return 'query'
  }

  if (
    id.includes('/i18next') ||
    id.includes('/react-i18next') ||
    id.includes('/i18next-browser-languagedetector') ||
    id.includes('/i18next-http-backend')
  ) {
    return 'i18n'
  }

  if (
    id.includes('/@radix-ui/') ||
    id.includes('/lucide-react/') ||
    id.includes('/class-variance-authority/') ||
    id.includes('/clsx/') ||
    id.includes('/tailwind-merge/') ||
    id.includes('/tw-animate-css/')
  ) {
    return 'ui-radix'
  }

  if (
    id.includes('/react-hook-form/') ||
    id.includes('/zod/') ||
    id.includes('/@hookform/resolvers/')
  ) {
    return 'form'
  }

  return 'vendor'
}

function resolveAssetFileName(fileName: string) {
  if (fileName.endsWith('.css')) {
    return 'assets/css/[name]-[hash][extname]'
  }

  if (/\.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(fileName)) {
    return 'assets/img/[name]-[hash][extname]'
  }

  if (/\.(woff2?|eot|ttf|otf)$/i.test(fileName)) {
    return 'assets/fonts/[name]-[hash][extname]'
  }

  return 'assets/[name]-[hash][extname]'
}
