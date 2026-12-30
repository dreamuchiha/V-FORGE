import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'V-FORGE', short_name: 'V-FORGE', start_url: './', display: 'standalone',
      background_color: '#000000', theme_color: '#000000',
      icons: [192, 512].map(s => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png' }))
    },
    workbox: { globPatterns: ['**/*.{js,css,html,png}'] }
  })]
});
