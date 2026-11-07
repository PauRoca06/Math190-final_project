import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { theoremSchema } from './content/schema';

/** Every .md file in src/content/theorems is one theorem page. The file name is its URL slug. */
const theorems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/theorems' }),
  schema: theoremSchema,
});

export const collections = { theorems };
