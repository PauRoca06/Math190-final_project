/**
 * The landing page's live example: one real theorem whose hypotheses can be
 * clicked, so the page explains the site by letting you do the one thing it does.
 * Removing a hypothesis crosses out the conclusion and shows the counterexample's
 * figure and its first paragraph, with a link to the full page for the rest.
 */
import { useEffect, useState, type CSSProperties } from 'react';
import type { Theorem } from '../../content/schema';
import { FigureView } from '../../figures/FigureView';
import { Rich } from '../theorem/Rich';
import { Statement } from '../theorem/Statement';
import { colorOf, theoremHeading } from '../theorem/model';

interface Props {
  theorem: Theorem;
  page: string;
}

export default function LandingDemo({ theorem, page }: Props) {
  const [dropped, setDropped] = useState<string | null>(null);
  const hyp = theorem.hypotheses.find((h) => h.id === dropped) ?? null;
  const cx = hyp?.counterexample ?? null;
  const figure = cx?.figure ?? theorem.example;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDropped(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // As on a theorem page: the figure takes the removed hypothesis's colour.
  const style = {
    '--accent': hyp ? colorOf(theorem.hypotheses, hyp.id) : 'var(--ink-2)',
    '--curve': cx ? 'var(--accent)' : 'var(--ink)',
  } as CSSProperties;

  return (
    <div className="demo" style={style}>
      <div className="demo__sentence">
        <Statement
          heading={theoremHeading(theorem.source)}
          statement={theorem.statement ?? ''}
          conclusion={theorem.conclusion ?? ''}
          hypotheses={theorem.hypotheses}
          dropped={dropped}
          conclusionState={cx ? 'fails' : 'holds'}
          onToggle={(id) => setDropped((d) => (d === id ? null : id))}
          onHover={() => {}}
        />
      </div>

      <div className="demo__stage graph-paper">
        {figure && (
          <div className="demo__figure">
            <FigureView figure={figure} animKey={dropped ?? 'example'} />
          </div>
        )}
        <div className="demo__note" aria-live="polite">
          {cx ? (
            <>
              <p className="demo__kicker pen">
                Without “<Rich text={hyp!.label} />”, the theorem breaks
              </p>
              <Rich block text={cx.text} className="demo__text" />
              <p className="demo__actions">
                <a className="more" href={page}>
                  Why it breaks, and where the proof fails →
                </a>
                <button type="button" className="btn btn--ghost" onClick={() => setDropped(null)}>
                  Put it back
                </button>
              </p>
            </>
          ) : (
            <>
              <p className="demo__kicker demo__kicker--ok">Every hypothesis holds</p>
              <p className="demo__prompt">
                Click a coloured hypothesis in the theorem to remove it.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
