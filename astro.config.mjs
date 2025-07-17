// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

export default defineConfig({
  integrations: [react()],

  devToolbar: {
    enabled: false,
  },

  vite: {
    plugins: [tailwindcss()],
    server: {
      host: true,
      allowedHosts: ['localhost', 'cd1067c7eb85.ngrok-free.app', '.ngrok-free.app'],
    },
  },
});
