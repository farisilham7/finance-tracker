import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/finance-tracker/',
  plugins: [tailwindcss()],
});