import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { parse as parseYaml } from 'yaml';
import { conceptSchema, theoremSchema } from './content/schema';

/** Every .md file in src/content/theorems is one theorem page. The file name is its URL slug. */
const theorems = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/theorems' }),
  schema: theoremSchema,
});

/** The Map of Analysis: one YAML list of concepts and what they are built on. */
const concepts = defineCollection({
  loader: file('src/content/map/concepts.yaml', {
    // Astro's default parser swallows YAML syntax errors into a debug log. Re-throw
    // them with the line number, because the usual mistake (an unquoted value
    // containing ": ") is otherwise very hard to find. See AUTHORING.md.
    parser: (text) => {
      try {
        return parseYaml(text);
      } catch (err) {
        throw new Error(
          `src/content/map/concepts.yaml is not valid YAML.\n${(err as Error).message}\n\n` +
            'Most often a value contains ": " or starts with a special character. ' +
            'Put it in a >- or | block (see AUTHORING.md).',
        );
      }
    },
  }),
  schema: conceptSchema,
});

export const collections = { theorems, concepts };
