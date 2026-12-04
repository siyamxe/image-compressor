// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.new/config
export default defineConfig({
  site: 'https://imagecompressor.siyamxe.workers.dev',
  integrations: [tailwind(), sitemap()],
});
