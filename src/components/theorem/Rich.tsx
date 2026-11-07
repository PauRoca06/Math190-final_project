import { renderRich } from '../../lib/rich';

interface Props {
  text: string;
  /** Block mode wraps paragraphs in <p>; inline mode renders a <span>. */
  block?: boolean;
  className?: string;
}

/** Text with $math$, **bold** and *italic*, as written in theorem files. */
export function Rich({ text, block = false, className }: Props) {
  const Tag = block ? 'div' : 'span';
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: renderRich(text, { block }) }} />;
}
