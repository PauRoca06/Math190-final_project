// Fail fast if src/content/map/concepts.yaml is not valid YAML, or if a theorem
// file splits inline math across a line break.
//
// Astro's file loader reports a parse error but carries on with whatever it
// cached last time, so a broken file can build fine locally for days while
// every clean build (GitHub Pages) fails. This runs before `astro dev` and
// `astro build` and stops them with the line number instead.
import { parse } from 'yaml';
import { readdirSync, readFileSync } from 'node:fs';

const path = 'src/content/map/concepts.yaml';
try {
  const data = parse(readFileSync(path, 'utf8'));
  if (!Array.isArray(data) || data.length === 0) throw new Error('expected a non-empty list');
} catch (err) {
  console.error(`\n${path} is not valid YAML:\n\n${err.message}\n`);
  process.exit(1);
}

// Inline math must open and close on the same line. The site's renderer reads
// $…$ one line at a time, so a line break inside it prints raw dollar signs.

const oddDollars = (line) => (line.replace(/\\\$/g, '').replace(/\$\$/g, '').match(/\$/g) ?? []).length % 2 === 1;
const problems = [];
for (const file of readdirSync('src/content/theorems')) {
  const fm = readFileSync(`src/content/theorems/${file}`, 'utf8').split('---')[1] ?? '';
  fm.split('\n').forEach((line, i) => {
    if (oddDollars(line)) problems.push(`  src/content/theorems/${file}, frontmatter line ${i}: ${line.trim().slice(0, 70)}`);
  });
}
if (problems.length) {
  console.error(`\nInline math ($…$) is split across a line break; keep each $…$ on one line:\n\n${problems.join('\n')}\n`);
  process.exit(1);
}
