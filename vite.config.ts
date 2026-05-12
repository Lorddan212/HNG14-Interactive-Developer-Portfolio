import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit()],
  build: {
    rolldownOptions: {
      checks: {
        pluginTimings: false
      }
    }
  },
  server: {
    host: '0.0.0.0'
  }
});
