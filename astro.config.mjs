// @ts-check
import { defineConfig } from 'astro/config';

// SITE and BASE let the same build serve a custom domain (BASE=/) or a
// GitHub Pages project page (BASE=/upp-website/).
export default defineConfig({
  site: process.env.SITE ?? 'https://example.com',
  base: process.env.BASE ?? '/',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
