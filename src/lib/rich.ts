/**
 * Render the small "rich text" dialect used in theorem frontmatter:
 *
 *   $…$        inline math (KaTeX)
 *   $$…$$      display math
 *   \$         a literal dollar sign
 *   **bold**   *italic*   `code`
 *   blank line → new paragraph (block mode only)
 *
 * Returns an HTML string. Content is author-controlled (our own .md files),
 * and all non-math text is HTML-escaped before formatting is applied.
 */
import katex from 'katex';

const PLACEHOLDER = (i: number) => `\u0000${i}\u0000`;

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function renderTex(tex: string, displayMode: boolean): string {
  return katex.renderToString(tex.trim(), { displayMode, throwOnError: false, strict: 'ignore' });
}

export function renderRich(text: string, { block = false }: { block?: boolean } = {}): string {
  const stash: string[] = [];
  const keep = (html: string) => {
    stash.push(html);
    return PLACEHOLDER(stash.length - 1);
  };

  let s = text
    .replace(/\\\$/g, () => keep('$'))
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => keep(renderTex(tex, true)))
    .replace(/\$([^$\n]+?)\$/g, (_, tex) => keep(renderTex(tex, false)));

  s = escapeHtml(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');

  if (block) {
    s = s
      .trim()
      .split(/\n\s*\n/)
      .map((p) => `<p>${p.trim()}</p>`)
      .join('');
  }

  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => stash[Number(i)]);
}
