// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages serves the demo under /hibiscus-casa-de-te/; locally the site sits at the root.
  site: process.env.PUBLIC_SITE_URL ?? 'https://example.com',
  base: process.env.BASE_PATH ?? '/',
  output: 'static',
  server: { port: 4332 },
});
