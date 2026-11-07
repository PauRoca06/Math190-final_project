/**
 * Course units, in the order of the Math 171 syllabus.
 * Every theorem's `unit` field must be one of these ids.
 */
export const UNITS = [
  { id: 'foundations', title: 'The Real Numbers', weeks: 'Weeks 1–2' },
  { id: 'sequences', title: 'Sequences & Limits', weeks: 'Weeks 3–4' },
  { id: 'series', title: 'Series', weeks: 'Week 5' },
  { id: 'continuity', title: 'Continuity', weeks: 'Week 6' },
  { id: 'metric', title: 'Metric Spaces & Compactness', weeks: 'Weeks 7–8' },
  { id: 'differentiation', title: 'Differentiation', weeks: 'Week 9' },
  { id: 'integration', title: 'Integration', weeks: 'Week 10' },
] as const;

export type UnitId = (typeof UNITS)[number]['id'];

export const UNIT_IDS = UNITS.map((u) => u.id) as [UnitId, ...UnitId[]];
