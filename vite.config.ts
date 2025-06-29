import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular'; // or similar if using Analog or another integration

export default defineConfig({
  plugins: [angular()],
  server: {
    allowedHosts: [
      'all'
    ]
  }
});