import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base relatif supaya jalan di GitHub Pages (/BantuComo/) maupun di akar domain
export default defineConfig({ base: './', plugins: [react()] });
