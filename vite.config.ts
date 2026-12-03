import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  base: '/nebula-quest/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
    target: 'es2017',
  },
  server: {
    host: true,
    port: 43210,
  },
});
