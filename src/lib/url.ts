/**
 * Build an internal link that respects the deploy base path
 * (`/Math190-final_project` on GitHub Pages, `/` in some previews).
 *
 *   href('theorems/extreme-value-theorem')  →  /Math190-final_project/theorems/extreme-value-theorem
 */
export function href(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}
