import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The domain lives here and in src/data/site.ts (SITE.url). robots.txt, llms.txt, RSS,
// canonical tags and schema are all generated from it at build.
const builtAt = new Date();
export default defineConfig({
  site: 'https://sumanbaral.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      filter: (page) => !/\/(404|card)(\.html)?\/?$/.test(page),
      serialize: (item) => ({ ...item, lastmod: builtAt.toISOString() }),
    }),
  ],
});
