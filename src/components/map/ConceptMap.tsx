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
 * handles interaction. The map fills the window and the interface stays out of
 * its way: a search bar, a rail of units I–VIII to jump between, zoom buttons and
 * a "?" for the legend. The panel only appears once something is selected.
 * Drag to move, pinch or Ctrl/⌘ + scroll to zoom (plain scrolling moves it).
 */
import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { unitNumeral } from '../../data/units';
import type { MapData } from '../../lib/map';
import { ConceptPanel } from './ConceptPanel';
import { MapHelp } from './MapHelp';
import { computeFocus, matches, nodeState } from './focus';
import { MapEdges } from './MapEdges';
import { MapNodeCard } from './MapNodeCard';

/** Zoom limits. 1 is the size the cards were designed at. */
const MIN_K = 0.2;
const MAX_K = 2;
/** Space kept clear on the right for the panel, on screens wide enough to show it beside the map. */
const PANEL_W = 392;
const WIDE = 1180;

interface View {
  x: number;
  y: number;
  k: number;
}

const clampK = (k: number) => Math.min(MAX_K, Math.max(MIN_K, k));

export default function ConceptMap({ data }: { data: MapData }) {
  const byId = useMemo(() => new Map(data.nodes.map((n) => [n.id, n])), [data]);
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  // Hover previews; otherwise the selection drives the highlight.
  const focus = useMemo(() => computeFocus(hovered ?? selected, byId), [hovered, selected, byId]);
  const selectedFocus = useMemo(() => computeFocus(selected, byId), [selected, byId]);

  const selectedRef = useRef<string | null>(null);
  const select = useCallback(
    (id: string | null, { scroll = false } = {}) => {
      selectedRef.current = id;
      setSelected(id);
      try {
        history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search);
      } catch {}
      if (id) {
        // Jumping to a concept (search, a link, the URL) frames it with its neighbours;
        // clicking one already on screen only nudges it clear of the panel.
        if (scroll) frame.current(id);
        else keepVisible.current(id);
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
        setHelpOpen(false);
        select(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [select]);

  // ---------- pan & zoom ----------
  const viewportRef = useRef<HTMLDivElement>(null);
  const [view, setViewState] = useState<View>({ x: 0, y: 0, k: 1 });
  const viewRef = useRef(view);
  const [animate, setAnimate] = useState(false);
  const [ready, setReady] = useState(false);

  /** The part of the viewport not covered by the panel (which is open only while something is selected). */
  const area = () => {
    const el = viewportRef.current;
    const w = el?.clientWidth ?? 1000;
    const h = el?.clientHeight ?? 800;
    const panel = selectedRef.current !== null;
    if (w >= WIDE) return { w: panel ? w - PANEL_W : w, h, top: 0 };
    // On a phone the panel is a sheet over the bottom 62% of the screen.
    return { w, h: panel ? h * 0.38 : h, top: 0 };
  };

  /** Keep some of the map on screen however far it is dragged. */
  const clampView = (v: View): View => {
    const { w, h } = area();
    const keep = 160;
    const mw = data.width * v.k;
    const mh = data.height * v.k;
    return {
      k: v.k,
      x: Math.min(w - keep, Math.max(keep - mw, v.x)),
      y: Math.min(h - keep, Math.max(keep - mh, v.y)),
    };
  };

  const setView = (v: View, smooth = false) => {
    const next = clampView(v);
    viewRef.current = next;
    setAnimate(smooth);
    setViewState(next);
  };

  /** Zoom by a factor, keeping the point (px, py) of the viewport still. */
  const zoomAt = (factor: number, px: number, py: number, smooth = false) => {
    const v = viewRef.current;
    const k = clampK(v.k * factor);
    const f = k / v.k;
    setView({ k, x: px - (px - v.x) * f, y: py - (py - v.y) * f }, smooth);
  };

  const zoomCentre = (factor: number) => {
    const { w, h } = area();
    zoomAt(factor, w / 2, h / 2, true);
  };

  /** The whole width of the map, from the top. On a phone that is too small to read,
      so the first view starts larger, at the top centre. */
  const fit = (smooth = false, readable = false) => {
    const { w } = area();
    let k = clampK(Math.min(1, (w - 48) / data.width));
    if (readable) k = Math.max(k, 0.6);
    setView({ k, x: (w - data.width * k) / 2, y: 84 }, smooth);
  };

  /** Fly to a concept, framing it together with what it directly rests on and leads to. */
  const frame = useRef<(id: string) => void>(() => {});
  frame.current = (id: string) => {
    const n = byId.get(id);
    if (!n) return;
    const group = [n, ...n.requires.map((r) => byId.get(r)!), ...n.leadsTo.map((r) => byId.get(r)!)];
    const pad = 140;
    const x0 = Math.min(...group.map((g) => g.x)) - pad;
    const x1 = Math.max(...group.map((g) => g.x)) + pad;
    const y0 = Math.min(...group.map((g) => g.y)) - pad;
    const y1 = Math.max(...group.map((g) => g.y)) + pad;
    const { w, h } = area();
    const k = clampK(Math.max(0.55, Math.min(1, w / (x1 - x0), h / (y1 - y0))));
    setView({ k, x: w / 2 - ((x0 + x1) / 2) * k, y: h / 2 - ((y0 + y1) / 2) * k }, true);
  };

  /** Pan just enough to keep a concept clear of the panel and the edges. */
  const keepVisible = useRef<(id: string) => void>(() => {});
  keepVisible.current = (id: string) => {
    const n = byId.get(id);
    if (!n) return;
    const { w, h } = area();
    const v = viewRef.current;
    const m = 120 * v.k + 40;
    const sx = v.x + n.x * v.k;
    const sy = v.y + n.y * v.k;
    const dx = sx < m ? m - sx : sx > w - m ? w - m - sx : 0;
    const dy = sy < m ? m - sy : sy > h - m ? h - m - sy : 0;
    if (dx || dy) setView({ ...v, x: v.x + dx, y: v.y + dy }, true);
  };

  /** Fly to a unit: its band across the screen, from its title. */
  const goToUnit = (index: number) => {
    const b = data.bands[index];
    const { w, h } = area();
    const k = clampK(Math.min(1, (w - 120) / data.width, (h - 100) / b.height));
    setView({ k, x: (w - data.width * k) / 2, y: 80 - b.top * k }, true);
  };

  // First view: fit, unless the URL names a concept (handled by the hash effect above).
  useEffect(() => {
    if (!byId.has(decodeURIComponent(location.hash.slice(1)))) fit(false, true);
    else frame.current(decodeURIComponent(location.hash.slice(1)));
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Wheel: Ctrl/⌘ (and trackpad pinch, which sends ctrlKey) zooms; plain scrolling moves the map.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(Math.exp(-e.deltaY * 0.0025), e.clientX - r.left, e.clientY - r.top);
      } else {
        const v = viewRef.current;
        setView({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY });
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drag with one pointer to move, pinch with two to zoom. A press that does not move is a click.
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ moved: boolean; dist: number }>({ moved: false, dist: 0 });

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesture.current = { moved: false, dist: pinchDist() };
  };

  const pinchDist = () => {
    const p = [...pointers.current.values()];
    return p.length === 2 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0;
  };

  const onPointerMove = (e: PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x;
    const dy = e.clientY - prev.y;
    if (!gesture.current.moved && Math.hypot(dx, dy) < 4) return;
    if (!gesture.current.moved) {
      gesture.current.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const d = pinchDist();
      const p = [...pointers.current.values()];
      const r = viewportRef.current!.getBoundingClientRect();
      if (gesture.current.dist) zoomAt(d / gesture.current.dist, (p[0].x + p[1].x) / 2 - r.left, (p[0].y + p[1].y) / 2 - r.top);
      gesture.current.dist = d;
    } else {
      const v = viewRef.current;
      setView({ ...v, x: v.x + dx, y: v.y + dy });
    }
  };

  const onPointerUp = (e: PointerEvent) => {
    pointers.current.delete(e.pointerId);
    gesture.current.dist = pinchDist();
  };

  // A drag that ends over a card should not also open it.
  const onClickCapture = (e: MouseEvent) => {
    if (gesture.current.moved) {
      e.stopPropagation();
      e.preventDefault();
      gesture.current.moved = false;
    }
  };

  // Keyboard: + and − zoom, 0 fits.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea')) return;
      if (e.key === '+' || e.key === '=') zoomCentre(1.25);
      else if (e.key === '-') zoomCentre(0.8);
      else if (e.key === '0') fit(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searching = query.trim().length > 0;
  const hits = searching ? data.nodes.filter((n) => matches(n, query)) : [];

  // "/" focuses the search, as on many sites.
  const searchRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !(e.target as HTMLElement).closest('input, textarea')) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const pick = (id: string) => {
    select(id, { scroll: true });
    setQuery('');
    searchRef.current?.blur();
  };

  // The unit under the middle of the screen, for the rail.
  const midY = (area().h / 2 - view.y) / view.k;
  const currentUnit = data.bands.findIndex((b) => midY >= b.top && midY < b.top + b.height);

  // The legend opens from the "?" button. A one-line hint shows until the first selection.
  const [helpOpen, setHelpOpen] = useState(false);
  const [hintGone, setHintGone] = useState(true);
  useEffect(() => {
    try {
      setHintGone(localStorage.getItem('map-hint-seen') === '1');
    } catch {
      setHintGone(false);
    }
  }, []);
  useEffect(() => {
    if (selected && !hintGone) {
      setHintGone(true);
      try {
        localStorage.setItem('map-hint-seen', '1');
      } catch {}
    }
  }, [selected, hintGone]);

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
              ref={searchRef}
              type="search"
              placeholder="Find a result…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && hits[0]) pick(hits[0].id);
              }}
              aria-label="Find a result"
              autoComplete="off"
            />
            {!searching && <kbd className="map-search__key">/</kbd>}
          </label>
          {searching && (
            <ul className="map-results" aria-label="Matches">
              {hits.length === 0 && <li className="map-results__none">Nothing matches “{query.trim()}”</li>}
              {hits.slice(0, 7).map((n) => (
                <li key={n.id}>
                  <button type="button" data-kind={n.kind} onClick={() => pick(n.id)}>
                    <span className="map-node__glyph" aria-hidden="true" />
                    {n.title}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="map-rail" aria-label="Units">
          {data.bands.map((b, i) => (
            <button
              key={b.unit}
              type="button"
              aria-current={i === currentUnit || undefined}
              onClick={() => goToUnit(i)}
            >
              <span className="map-rail__num">{unitNumeral(b.index)}</span>
              <span className="map-rail__title">{b.title}</span>
            </button>
          ))}
        </nav>

        <div
          className="map-viewport graph-paper"
          ref={viewportRef}
          data-ready={ready || undefined}
          style={{
            ['--graph-size' as string]: `${24 * view.k}px`,
            backgroundPosition: `${view.x - 1}px ${view.y - 1}px`,
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
          onClick={(e) => e.target === e.currentTarget && select(null)}
        >
          <div
            className="map"
            data-focused={focus.active ? true : undefined}
            data-animate={animate || undefined}
            data-far={view.k < 0.6 || undefined}
            style={{
              ['--k' as string]: view.k,
              width: data.width,
              height: data.height,
              transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
            }}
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

        <div className="map-zoom" role="group" aria-label="Zoom">
          <button type="button" onClick={() => zoomCentre(1.25)} aria-label="Zoom in" title="Zoom in (+)">+</button>
          <button type="button" onClick={() => zoomCentre(0.8)} aria-label="Zoom out" title="Zoom out (−)">−</button>
          <button type="button" className="map-zoom__fit" onClick={() => fit(true)} title="Show the whole map (0)">
            Fit
          </button>
        </div>

        <MapHelp open={helpOpen} onToggle={() => setHelpOpen((o) => !o)} counts={{ concepts: data.nodes.length, edges: data.nodes.reduce((n, c) => n + c.requires.length, 0) }} />

        {!hintGone && !selected && (
          <p className="map-hint" role="status">
            Click a result to see what it rests on and what it leads to.
          </p>
        )}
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
