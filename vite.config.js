import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'C-MAC Innovation Hub',
        short_name: 'C-MAC',
        description: 'C-MAC Mobile Edge Diagnostics and Community Portal',
        theme_color: '#000000',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'Icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'Icon-192.png', sizes: '512x512', type: 'image/png' },
          { src: 'Icon-192.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      }
    })
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        support: resolve(__dirname, 'support.html'),
        leadership: resolve(__dirname, 'leadership.html'),
        mentorship: resolve(__dirname, 'mentorship.html'),
        publications: resolve(__dirname, 'publications.html'),
        researchHub: resolve(__dirname, 'research-hub.html'),
        admin: resolve(__dirname, 'admin.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@supabase')) {
              return 'vendor-supabase';
            }
            if (id.includes('tailwindcss') || id.includes('@tailwindcss')) {
              return 'vendor-tailwind';
            }
            if (id.includes('@vercel')) {
              return 'vendor-vercel';
            }
            return 'vendor';
          }
        }
      }
    }
  },
  server: {
    fs: {
      allow: [
        '.',
        'C:/Users/isaac/.gemini/antigravity-ide/brain/413e2e63-64b1-4304-b6ac-0d0c80f044a2'
      ]
    }
  }
});
