// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';

// https://astro.build/config
export default defineConfig({
  site: 'https://kitbreak.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap(),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  compressHTML: true,
  build: {
    format: 'directory'
  },
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'kitbreak.com' },
      { protocol: 'https', hostname: '**.kitbreak.com' },
    ],
  },
});
