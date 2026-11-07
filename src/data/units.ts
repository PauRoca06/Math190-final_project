/**
 * Course units, following the order of the Math 171 lectures.
 * Every theorem and map concept's `unit` field must be one of these ids.
 *
 * `lectures` is the lecture range the unit covers, shown on the map and the
 * course outline.
 */
export const UNITS = [
  { id: 'reals', title: 'The Real Numbers', weeks: 'Lectures 1–2' },
  { id: 'sequences', title: 'Sequences', weeks: 'Lectures 3–5' },
  { id: 'series', title: 'Infinite Series', weeks: 'Lectures 5–6' },
  { id: 'continuity', title: 'Limits & Continuity on ℝ', weeks: 'Lectures 7–8' },
  { id: 'metric', title: 'Metric Spaces', weeks: 'Lectures 8–11' },
  { id: 'compactness', title: 'Compactness & Connectedness', weeks: 'Lectures 12–13' },
] as const;

export type UnitId = (typeof UNITS)[number]['id'];

export const UNIT_IDS = UNITS.map((u) => u.id) as [UnitId, ...UnitId[]];
