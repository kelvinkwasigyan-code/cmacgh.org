import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sandbox: resolve(__dirname, 'sandbox.html'),
        support: resolve(__dirname, 'support.html'),
        leadership: resolve(__dirname, 'leadership.html'),
        mentorship: resolve(__dirname, 'mentorship.html'),
        publications: resolve(__dirname, 'publications.html'),
        researchHub: resolve(__dirname, 'research-hub.html'),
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
