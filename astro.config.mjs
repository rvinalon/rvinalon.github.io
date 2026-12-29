// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Static site for the user/organization Pages repo rvinalon.github.io.
// No `base` path: this repository is served from the domain root.
// If a custom domain is approved later, change `site` here and in
// public/robots.txt, then update the canonical URLs in one reviewable PR.
export default defineConfig({
  site: 'https://rvinalon.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
});
