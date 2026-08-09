import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    fs: {
      allow: [
        '.',
        'C:/Users/isaac/.gemini/antigravity-ide/brain/413e2e63-64b1-4304-b6ac-0d0c80f044a2'
      ]
    }
  }
});
