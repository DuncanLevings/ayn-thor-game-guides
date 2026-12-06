import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';

const root = path.resolve(import.meta.dirname);

export default defineConfig({
  root,
  // Relative base works on GitHub Pages under any repo path (hash routing).
  base: './',
  define: { __BUILD_TIME__: JSON.stringify(new Date().toISOString()) },
  build: { outDir: path.resolve(root, '../dist'), emptyOutDir: true, target: 'es2022' },
  server: { host: true },
  plugins: [
    preact(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['icons/*.png', 'icons/*.svg'],
      manifest: {
        name: 'Thor Game Guides',
        short_name: 'Guides',
        description: 'Offline step-by-step game guides for the Ayn Thor bottom screen.',
        display: 'fullscreen',
        display_override: ['fullscreen', 'standalone'],
        orientation: 'any',
        background_color: '#000000',
        theme_color: '#000000',
        start_url: './',
        scope: './',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // App shell + all text content precached; media cached on demand.
        globPatterns: ['**/*.{html,js,css,png,svg,woff2}', 'content/**/*.json'],
        globIgnores: ['content/*/media/**'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            urlPattern: ({ url }) => /\/content\/[^/]+\/media\//.test(url.pathname),
            handler: 'CacheFirst',
            options: { cacheName: 'guide-media', expiration: { maxEntries: 2000 } },
          },
        ],
      },
    }),
  ],
});
