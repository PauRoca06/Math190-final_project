/**
 * The Map of Analysis (a React island).
 *
 * State:
 *   selected – the concept shown in the panel (synced with the URL hash, so
 *              /map#heine-borel links straight to it)
 *   hovered  – previews a concept's connections without selecting it
 *   query    – title search
 *
 * Layout comes precomputed from the server (src/lib/graph.ts); this component
 * only scales it to fit and handles interaction.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { unitNumeral } from '../../data/units';
import type { MapData } from '../../lib/map';
import { ConceptPanel } from './ConceptPanel';
import { computeFocus, matches, nodeState } from './focus';
import { MapEdges } from './MapEdges';
import { MapNodeCard } from './MapNodeCard';

/** Never shrink the map below this; scroll sideways instead. */
const MIN_SCALE = 0.72;

export default function ConceptMap({ data }: { data: MapData }) {
  const byId = useMemo(() => new Map(data.nodes.map((n) => [n.id, n])), [data]);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  // Hover previews; otherwise the selection drives the highlight.
  const focus = useMemo(() => computeFocus(hovered ?? selected, byId), [hovered, selected, byId]);
  const selectedFocus = useMemo(() => computeFocus(selected, byId), [selected, byId]);

  const select = useCallback(
    (id: string | null, { scroll = false } = {}) => {
      setSelected(id);
      try {
        history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search);
      } catch {}
      if (id && scroll) {
        requestAnimationFrame(() =>
          document.getElementById(`node-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' }),
        );
      }
    },
    [],
  );

  // Open the concept named in the URL hash, and follow back/forward hash changes.
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (byId.has(id)) select(id, { scroll: true });
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [byId, select]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuery('');
        select(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [select]);

  // Scale the map down to fit its column (within reason).
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(Math.max(MIN_SCALE, Math.min(1, entry.contentRect.width / data.width)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [data.width]);

  const searching = query.trim().length > 0;
  const hits = searching ? data.nodes.filter((n) => matches(n, query)) : [];

  return (
    <div className="map-layout">
      <div className="map-main">
        <div className="map-toolbar">
          <label className="map-search">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              placeholder="Find a concept…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && hits[0]) {
                  select(hits[0].id, { scroll: true });
                  setQuery('');
                }
              }}
              aria-label="Find a concept"
              autoComplete="off"
            />
          </label>
          <p className="map-toolbar__status" aria-live="polite">
            {searching
              ? `${hits.length} match${hits.length === 1 ? '' : 'es'}${hits.length ? ' · Enter to open' : ''}`
              : `${data.nodes.length} concepts · ${data.nodes.reduce((s, n) => s + n.requires.length, 0)} connections`}
          </p>
          <ul className="map-key" aria-label="Highlight colours">
            <li className="tone-prereq">rests on</li>
            <li className="tone-consequence">leads to</li>
          </ul>
        </div>

        <div className="map-frame graph-paper" ref={frameRef}>
          <div className="map-scaler" style={{ width: data.width * scale, height: data.height * scale }}>
            <div
              className="map"
              data-focused={focus.active ? true : undefined}
              style={{ width: data.width, height: data.height, transform: `scale(${scale})` }}
              onClick={(e) => e.target === e.currentTarget && select(null)}
            >
              {data.bands.map((b) => (
                <div key={b.unit} className="map-band" data-odd={b.index % 2 || undefined} style={{ top: b.top, height: b.height }}>
                  <span className="map-band__label">
                    <span className="map-band__num">{unitNumeral(b.index)}.</span>
                    {b.title}
                    <span className="map-band__lectures">{b.lectures}</span>
                  </span>
                </div>
              ))}

              <MapEdges layer="under" nodes={data.nodes} byId={byId} focus={focus} width={data.width} height={data.height} />

              {data.nodes.map((n) => (
                <MapNodeCard
                  key={n.id}
                  node={n}
                  state={nodeState(n.id, focus)}
                  selected={selected === n.id}
                  searchHit={searching ? hits.includes(n) : null}
                  onSelect={(id) => select(selected === id ? null : id)}
                  onHover={setHovered}
                />
              ))}

              <MapEdges layer="over" nodes={data.nodes} byId={byId} focus={focus} width={data.width} height={data.height} />
            </div>
          </div>
        </div>
      </div>

      <ConceptPanel
        node={selected ? byId.get(selected)! : null}
        byId={byId}
        focus={selectedFocus}
        onSelect={(id) => select(id, { scroll: true })}
        onClose={() => select(null)}
      />
    </div>
  );
}
