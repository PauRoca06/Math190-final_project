/**
 * The arrows of the map, drawn in one SVG layer beneath the node cards.
 * Each arrow leaves the bottom of a requirement and enters the top of the
 * concept that needs it, as a smooth vertical S-curve.
 */
import { UNITS } from '../../data/units';
import { LAYOUT } from '../../lib/graph';
import type { MapNode } from '../../lib/map';
import { edgeState, type Focus } from './focus';

interface Props {
  /**
   * `under`: resting and dimmed arrows, beneath the cards.
   * `over`: highlighted arrows, above the cards, so an arrow that passes an
   * unrelated card is seen crossing it rather than ending in it.
   */
  layer: 'under' | 'over';
  nodes: MapNode[];
  byId: Map<string, MapNode>;
  focus: Focus;
  width: number;
  height: number;
}

function curve(a: MapNode, b: MapNode): string {
  const x1 = a.x;
  const y1 = a.y + LAYOUT.nodeH / 2;
  const x2 = b.x;
  const y2 = b.y - LAYOUT.nodeH / 2 - 4; // stop just short so the arrowhead shows
  const bend = Math.min(90, Math.max(30, (y2 - y1) * 0.5));
  return `M${x1},${y1} C${x1},${y1 + bend} ${x2},${y2 - bend} ${x2},${y2}`;
}

const unitIndex = (n: MapNode) => UNITS.findIndex((u) => u.id === n.unit);

/**
 * Arrows that skip over a whole unit (e.g. Completeness → Riemann Integral)
 * are faded until a concept on them is in focus, so the resting map stays readable.
 */
const isLong = (a: MapNode, b: MapNode) => unitIndex(b) - unitIndex(a) >= 2;

export function MapEdges({ layer, nodes, byId, focus, width, height }: Props) {
  const edges = nodes.flatMap((to) => to.requires.map((from) => ({ from: byId.get(from)!, to })));
  const lit = (state: string) => state === 'prereq' || state === 'consequence';
  const drawn = edges
    .map((e) => ({ ...e, state: edgeState(e.from.id, e.to.id, focus) }))
    .filter((e) => lit(e.state) === (layer === 'over'));

  return (
    <svg className={`map__edges map__edges--${layer}`} width={width} height={height} aria-hidden="true">
      <defs>
        {(['idle', 'dim', 'prereq', 'consequence'] as const).map((s) => (
          <marker key={s} id={`arrow-${layer}-${s}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,1 L8,5 L0,9 Z" className={`map__arrow map__arrow--${s}`} />
          </marker>
        ))}
      </defs>
      {drawn.map(({ from, to, state }) => (
        <path
          key={`${from.id}>${to.id}`}
          d={curve(from, to)}
          className={`map__edge map__edge--${state}`}
          data-long={(state === 'idle' && isLong(from, to)) || undefined}
          markerEnd={state === 'idle' && isLong(from, to) ? undefined : `url(#arrow-${layer}-${state})`}
        />
      ))}
    </svg>
  );
}
