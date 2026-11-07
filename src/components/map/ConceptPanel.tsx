/**
 * The side panel: an introduction when nothing is selected, otherwise the
 * selected concept's statement, intuition and connections.
 */
import type { MapNode } from '../../lib/map';
import { UNITS } from '../../data/units';
import { KIND_LABEL, type Focus } from './focus';

interface Props {
  node: MapNode | null;
  byId: Map<string, MapNode>;
  focus: Focus;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function ConceptPanel({ node, byId, focus, onSelect, onClose }: Props) {
  return (
    <aside className="map-panel" data-open={node ? true : undefined} aria-label="Concept details">
      {node ? (
        <Details key={node.id} node={node} byId={byId} focus={focus} onSelect={onSelect} onClose={onClose} />
      ) : (
        <Intro byId={byId} onSelect={onSelect} />
      )}
    </aside>
  );
}

function Details({ node, byId, focus, onSelect, onClose }: Required<Omit<Props, 'node'>> & { node: MapNode }) {
  const unit = UNITS.find((u) => u.id === node.unit)!;
  return (
    <div className="map-panel__body">
      <div className="map-panel__top">
        <p className="map-panel__kicker" data-kind={node.kind}>
          <span className="map-node__glyph" aria-hidden="true" />
          {KIND_LABEL[node.kind]} · {unit.title}
        </p>
        <button type="button" className="map-panel__close" onClick={onClose} aria-label="Close">
          ×
        </button>
      </div>

      <h2 className="map-panel__title">{node.title}</h2>
      <div className="map-panel__statement" dangerouslySetInnerHTML={{ __html: node.statementHtml }} />
      {node.whyHtml && <p className="map-panel__why" dangerouslySetInnerHTML={{ __html: node.whyHtml }} />}
      {node.source && <p className="map-panel__source">{node.source}</p>}

      {node.page && (
        <a className="btn btn--primary map-panel__cta" href={node.page}>
          {node.hypothesisCount > 0 ? 'Drop its hypotheses →' : 'Read the proof →'}
        </a>
      )}

      <Links title="Built on" tone="prereq" ids={node.requires} byId={byId} onSelect={onSelect} empty="Nothing: this is a starting point." />
      <Links title="Leads to" tone="consequence" ids={node.leadsTo} byId={byId} onSelect={onSelect} empty="Nothing on this map yet." />
      {node.alsoFrom.length > 0 && (
        <Links title="Another route: also follows from" tone="neutral" ids={node.alsoFrom} byId={byId} onSelect={onSelect} />
      )}

      <p className="map-panel__tally">
        Rests on <strong className="tone-prereq">{focus.prereqs.size}</strong> concepts in total and leads to{' '}
        <strong className="tone-consequence">{focus.consequences.size}</strong>. Both are highlighted on the map.
      </p>
    </div>
  );
}

interface LinksProps {
  title: string;
  tone: 'prereq' | 'consequence' | 'neutral';
  ids: string[];
  byId: Map<string, MapNode>;
  onSelect: (id: string) => void;
  empty?: string;
}

function Links({ title, tone, ids, byId, onSelect, empty }: LinksProps) {
  return (
    <section className="map-panel__links">
      <h3>{title}</h3>
      {ids.length === 0 ? (
        <p className="map-panel__empty">{empty}</p>
      ) : (
        <ul>
          {ids.map((id) => (
            <li key={id}>
              <button type="button" className={`map-link map-link--${tone}`} onClick={() => onSelect(id)}>
                {byId.get(id)!.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const STARTERS = [
  { id: 'completeness', text: 'the axiom almost everything rests on' },
  { id: 'extreme-value-theorem', text: 'where compactness first pays off' },
  { id: 'fundamental-theorem-calculus', text: 'see the whole course it rests on' },
];

function Intro({ byId, onSelect }: { byId: Map<string, MapNode>; onSelect: (id: string) => void }) {
  return (
    <div className="map-panel__body map-panel__intro">
      <p className="eyebrow">How to read the map</p>
      <p>
        Each card is an axiom, a definition or a theorem. An arrow <strong>A → B</strong> means a standard proof of B
        uses A, or that B is defined in terms of A.
      </p>
      <p>
        Click a concept to see its statement. Everything it <span className="tone-prereq">rests on</span> and everything it{' '}
        <span className="tone-consequence">leads to</span> lights up.
      </p>
      <ul className="map-legend">
        <li data-kind="axiom">
          <span className="map-node__glyph" /> Axiom
        </li>
        <li data-kind="definition">
          <span className="map-node__glyph" /> Definition
        </li>
        <li data-kind="theorem">
          <span className="map-node__glyph" /> Theorem
        </li>
        <li>
          <span className="map-node__live" /> Has an interactive page
        </li>
      </ul>
      <p className="eyebrow map-panel__start">Try</p>
      <ul className="map-panel__starters">
        {STARTERS.filter((s) => byId.has(s.id)).map((s) => (
          <li key={s.id}>
            <button type="button" className="map-link" onClick={() => onSelect(s.id)}>
              {byId.get(s.id)!.title}
            </button>
            <span>{s.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
