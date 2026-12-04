/**
 * One concept on the map: a small card showing its kind and title.
 */
import { LAYOUT } from '../../lib/graph';
import type { MapNode } from '../../lib/map';
import { KIND_LABEL, type NodeState } from './focus';

interface Props {
  node: MapNode;
  state: NodeState;
  selected: boolean;
  searchHit: boolean | null; // null = no search running
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

export function MapNodeCard({ node, state, selected, searchHit, onSelect, onHover }: Props) {
  return (
    <button
      type="button"
      id={`node-${node.id}`}
      className="map-node"
      data-kind={node.kind}
      data-state={state}
      data-selected={selected || undefined}
      data-search={searchHit === null ? undefined : searchHit ? 'hit' : 'miss'}
      style={{
        left: node.x - LAYOUT.nodeW / 2,
        top: node.y - LAYOUT.nodeH / 2,
        width: LAYOUT.nodeW,
        height: LAYOUT.nodeH,
      }}
      aria-pressed={selected}
      onClick={() => onSelect(node.id)}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(node.id)}
      onBlur={() => onHover(null)}
    >
      <span className="map-node__kind">
        <span className="map-node__glyph" aria-hidden="true" />
        {KIND_LABEL[node.kind]}
        {node.page && node.hypothesisCount > 0 && (
          <span className="map-node__dots" title={`${node.hypothesisCount} hypotheses to remove`}>
            {Array.from({ length: node.hypothesisCount }, (_, i) => (
              <span key={i} style={{ background: `var(--h${(i % 6) + 1})` }} />
            ))}
          </span>
        )}
      </span>
      <span className="map-node__title">{node.title}</span>
    </button>
  );
}
