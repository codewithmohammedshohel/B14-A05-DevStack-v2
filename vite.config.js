import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/B14-A05-DevStack-v2/',
  plugins: [react(), tailwindcss()],
});