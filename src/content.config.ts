import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { conceptSchema, theoremSchema } from './content/schema';

/** Every .md file in src/content/theorems is one theorem page. The file name is its URL slug. */
const theorems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/theorems' }),
  schema: theoremSchema,
});

/** The Map of Analysis: one YAML list of concepts and what they are built on. */
const concepts = defineCollection({
  loader: file('src/content/map/concepts.yaml'),
  schema: conceptSchema,
});

export const collections = { theorems, concepts };
