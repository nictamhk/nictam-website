import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://stopsalong.nictam.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (url) => new URL(url).pathname !== '/',
  })],
});
