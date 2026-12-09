/**
 * The map's legend, behind a "?" button in the corner: how to read the cards and
 * arrows, and how to move around. Out of the way until someone asks.
 */
interface Props {
  open: boolean;
  onToggle: () => void;
  counts: { concepts: number; edges: number };
}

export function MapHelp({ open, onToggle, counts }: Props) {
  return (
    <div className="map-help">
      {open && (
        <div className="map-help__card" id="map-help" role="dialog" aria-label="How to read the map">
          <p>
            Each card is an axiom, a definition or a theorem. An arrow <strong>A → B</strong> means the lecture’s proof
            of B uses A, or that B is defined in terms of A.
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
              <span className="map-node__dots" aria-hidden="true">
                <span style={{ background: 'var(--h1)' }} />
                <span style={{ background: 'var(--h2)' }} />
              </span>{' '}
              Has a page: one dot per hypothesis you can remove
            </li>
            <li className="tone-prereq">
              <span className="map-legend__line" /> What the selected result rests on
            </li>
            <li className="tone-consequence">
              <span className="map-legend__line" /> What it leads to
            </li>
          </ul>
          <p className="map-help__moves">
            Drag to move · pinch or Ctrl/⌘ + scroll to zoom · <kbd>/</kbd> to search · <kbd>Esc</kbd> to clear
          </p>
          <p className="map-help__count">
            {counts.concepts} results and definitions · {counts.edges} connections
          </p>
        </div>
      )}
      <button
        type="button"
        className="map-help__button"
        aria-expanded={open}
        aria-controls="map-help"
        aria-label={open ? 'Close the legend' : 'How to read the map'}
        title="How to read the map"
        onClick={onToggle}
      >
        {open ? '×' : '?'}
      </button>
    </div>
  );
}
