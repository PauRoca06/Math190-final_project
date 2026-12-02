/**
 * Course units, following the order of the Math 171 lectures.
 * Every theorem and map concept's `unit` field must be one of these ids.
 *
 * `lectures` is the range of lectures the unit's results come from, shown on the
 * map and the course outline. The ranges overlap where a lecture ended one topic
 * and began the next.
 */
export const UNITS = [
  { id: 'reals', title: 'Sets and the Real Numbers', lectures: 'Lectures 1–2' },
  { id: 'sequences', title: 'Sequences', lectures: 'Lectures 2–5' },
  { id: 'series', title: 'Infinite Series', lectures: 'Lectures 5–6' },
  { id: 'continuity', title: 'Limits & Continuity on ℝ', lectures: 'Lectures 7–8' },
  { id: 'metric', title: 'Metric Spaces', lectures: 'Lectures 8–12' },
  { id: 'compactness', title: 'Compactness, Connectedness & Completeness', lectures: 'Lectures 12–14' },
  { id: 'differentiation', title: 'Differential Calculus on ℝ', lectures: 'Lectures 15–17' },
  { id: 'integration', title: 'The Riemann Integral', lectures: 'Lectures 17–18' },
] as const;

export type UnitId = (typeof UNITS)[number]['id'];

export const UNIT_IDS = UNITS.map((u) => u.id) as [UnitId, ...UnitId[]];

/** The unit's number as a roman numeral, as the notes number their parts (I, II, … VIII). */
export function unitNumeral(index: number): string {
  return ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][index] ?? String(index + 1);
}
