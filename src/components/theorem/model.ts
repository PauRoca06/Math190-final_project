/**
 * Pure helpers for the theorem explorer: no React, no DOM.
 * Keeping this logic here makes the components short and easy to read.
 */
import type { Hypothesis, Theorem } from '../../content/schema';

/** CSS colour for the i-th hypothesis (palette defined in styles/tokens.css). */
export function hypothesisColor(index: number): string {
  return `var(--h${(index % 6) + 1})`;
}

/** The hypotheses the reader can switch off. `fixed` ones are left as prose. */
export function droppable(hypotheses: Hypothesis[]): Hypothesis[] {
  return hypotheses.filter((h) => !h.fixed);
}

/**
 * Colour for one hypothesis by id. Only droppable hypotheses are counted, so
 * the palette runs 1, 2, 3 down the page however many fixed ones sit between
 * them; a fixed hypothesis gets the neutral ink instead.
 */
export function colorOf(hypotheses: Hypothesis[], id: string): string {
  const i = droppable(hypotheses).findIndex((h) => h.id === id);
  return i < 0 ? 'var(--ink-3)' : hypothesisColor(i);
}

export type StatementPart =
  | { kind: 'text'; text: string }
  | { kind: 'hypothesis'; id: string }
  | { kind: 'conclusion' };

/** Split "If f is [[continuous]] … then [[conclusion]]." into parts. */
export function parseStatement(statement: string): StatementPart[] {
  return statement.split(/\[\[([a-z0-9-]+)\]\]/g).map((chunk, i): StatementPart => {
    if (i % 2 === 0) return { kind: 'text', text: chunk };
    return chunk === 'conclusion' ? { kind: 'conclusion' } : { kind: 'hypothesis', id: chunk };
  });
}

/**
 * What we currently know about the conclusion:
 *  holds    – every hypothesis is on, or the dropped one is not needed
 *  unknown  – a hypothesis is off and we have not seen a counterexample
 *  fails    – a counterexample has been revealed
 *
 * With no counterexample written yet the state stays `unknown`: the site should
 * never assert that the theorem breaks before it can show why.
 */
export type ConclusionState = 'holds' | 'unknown' | 'fails';

/**
 * How far into a counterexample the student has read:
 *   0 – nothing yet (predict first)
 *   1 – the object only, when the counterexample holds its reasoning back
 *   2 – the whole thing
 */
export type RevealStage = 0 | 1 | 2;

/** The stage after one more click: a counterexample with no `why` goes straight to the end. */
export function nextStage(h: Hypothesis | null, stage: RevealStage): RevealStage {
  if (stage === 0 && h?.counterexample?.why) return 1;
  return 2;
}

export function conclusionState(dropped: Hypothesis | null, revealed: boolean): ConclusionState {
  if (!dropped || dropped.stillHolds) return 'holds';
  return revealed && dropped.counterexample ? 'fails' : 'unknown';
}

/** 1-based numbers of the proof steps that use a hypothesis. */
export function stepsUsing(theorem: Theorem, id: string): number[] {
  return (theorem.proof?.steps ?? []).flatMap((s, i) => (s.uses.includes(id) ? [i + 1] : []));
}

/**
 * The run-in heading of the statement, as a textbook sets it: "Theorem 34.4".
 * Read from the source line ("Lecture 8 · Thm 34.4"); the full source is shown
 * in the page header, so only the first label and number are kept here.
 */
export function theoremHeading(source: string | undefined): string {
  const ref = (source ?? '').replace(/^Lectures? [\d–]+( and [^·]*)? · /, '');
  const names: Record<string, string> = { Thm: 'Theorem', Lemma: 'Lemma', Cor: 'Corollary', Corollary: 'Corollary' };
  const m = ref.match(/^(Thm|Lemma|Cor|Corollary)\b\s*([\d.–]+)?/);
  if (!m) return 'Theorem';
  return m[2] ? `${names[m[1]]} ${m[2]}` : names[m[1]];
}
