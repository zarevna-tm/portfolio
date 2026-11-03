import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages отдаёт сайт из подкаталога /portfolio/; без base пути к ассетам дают 404
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
});
