/**
 * Loading and organising theorems for pages (server side only).
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { isCore } from '../data/core';
import { UNITS } from '../data/units';

export type TheoremEntry = CollectionEntry<'theorems'>;

/**
 * A theorem gets its own page when it is in the selection (src/data/core.ts)
 * and is a draft or ready. The other theorem files are kept but not published.
 */
export const hasPage = (t: TheoremEntry) => isCore(t.id) && t.data.status !== 'planned';

const unitIndex = (id: string) => UNITS.findIndex((u) => u.id === id);

/** The selected theorems, in course order (unit, then `order`). */
export async function allTheorems(): Promise<TheoremEntry[]> {
  const entries = (await getCollection('theorems')).filter((t) => isCore(t.id));
  return entries.sort(
    (a, b) => unitIndex(a.data.unit) - unitIndex(b.data.unit) || a.data.order - b.data.order,
  );
}

/**
 * Theorems grouped by course unit, in lecture order. Every unit is returned, even
 * one with no theorem pages yet, so the outline numbering always matches the
 * Map of Analysis and no part of the course silently disappears.
 */
export async function theoremsByUnit() {
  const all = await allTheorems();
  return UNITS.map((unit, index) => ({
    unit,
    index,
    theorems: all.filter((t) => t.data.unit === unit.id),
  }));
}

/** "Lecture 8 · Thm 34.4" → "Thm 34.4": the reference a student would look up in the notes. */
export function sourceRef(source: string | undefined): string {
  if (!source) return '';
  const i = source.indexOf(' · ');
  return i >= 0 ? source.slice(i + 3) : source;
}
