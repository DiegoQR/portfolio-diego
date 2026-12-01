import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  define: { 'import.meta.env.BUILD_YEAR': new Date().getUTCFullYear() },
  plugins: [react(), tailwindcss()],
});
