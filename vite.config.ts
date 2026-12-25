import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/metech-fizibilite-portali/',
  plugins: [react()],
});
