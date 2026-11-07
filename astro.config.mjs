// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// The site is deployed to GitHub Pages at
//   https://pauroca06.github.io/Math190-final_project/
// so every internal link must go through `import.meta.env.BASE_URL`
// (see `src/lib/url.ts`).
export default defineConfig({
  site: 'https://pauroca06.github.io',
  base: '/Math190-final_project',
  trailingSlash: 'ignore',
  integrations: [react(), mdx()],
  markdown: {
    // remark/rehype pipeline so `$…$` and `$$…$$` in Markdown bodies render with KaTeX.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
});
