// Fail fast if src/content/map/concepts.yaml is not valid YAML.
//
// Astro's file loader reports a parse error but carries on with whatever it
// cached last time, so a broken file can build fine locally for days while
// every clean build (GitHub Pages) fails. This runs before `astro dev` and
// `astro build` and stops them with the line number instead.
import { parse } from 'yaml';
import { readFileSync } from 'node:fs';

const path = 'src/content/map/concepts.yaml';
try {
  const data = parse(readFileSync(path, 'utf8'));
  if (!Array.isArray(data) || data.length === 0) throw new Error('expected a non-empty list');
} catch (err) {
  console.error(`\n${path} is not valid YAML:\n\n${err.message}\n`);
  process.exit(1);
}
