/**
 * The shape of a theorem file (src/content/theorems/*.md).
 *
 * This file is the single source of truth: Astro validates every theorem
 * against it at build time, and the React components import the inferred
 * TypeScript types from here. If you add a field, add it here first.
 *
 * See AUTHORING.md for a friendly walkthrough with examples.
 */
import { z } from 'astro/zod';
import { UNIT_IDS } from '../data/units';

/* ───────────────────────── Figures ───────────────────────── */

const tone = z.enum(['ok', 'fail', 'muted', 'accent']);

/** Something drawn on top of the graph: a point, a line, a domain interval… */
export const markSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('point'),
    x: z.number(),
    /** Omit to evaluate the function at x. */
    y: z.number().optional(),
    open: z.boolean().default(false),
    label: z.string().optional(),
    tone: tone.default('accent'),
  }),
  z.object({
    kind: z.literal('hline'),
    y: z.number(),
    label: z.string().optional(),
    tone: tone.default('muted'),
  }),
  z.object({
    kind: z.literal('vline'),
    x: z.number(),
    label: z.string().optional(),
    tone: tone.default('muted'),
  }),
  z.object({
    /** A highlighted interval on the x-axis, e.g. the domain. */
    kind: z.literal('interval'),
    from: z.number(),
    to: z.number(),
    open: z.tuple([z.boolean(), z.boolean()]).default([false, false]),
    label: z.string().optional(),
    tone: tone.default('accent'),
  }),
  z.object({
    /** A straight segment between two points: a chord, a tangent, a gap. */
    kind: z.literal('segment'),
    from: z.tuple([z.number(), z.number()]),
    to: z.tuple([z.number(), z.number()]),
    label: z.string().optional(),
    place: z.enum(['above', 'below', 'right', 'left', 'above-right', 'above-left']).default('above'),
    dashed: z.boolean().default(true),
    tone: tone.default('accent'),
  }),
  z.object({
    /** Free-floating text anywhere on the figure. */
    kind: z.literal('note'),
    x: z.number(),
    y: z.number(),
    text: z.string(),
    place: z.enum(['above', 'below', 'right', 'left', 'above-right', 'above-left']).default('right'),
    tone: tone.default('accent'),
  }),
]);

/** One piece of a (possibly piecewise) function y = f(x) on [from, to]. */
export const pieceSchema = z.object({
  /** A JavaScript expression in x, e.g. "1/x" or "sin(1/x)". Math functions are in scope. */
  f: z.string(),
  from: z.number(),
  to: z.number(),
  /** Open endpoints are drawn as hollow dots, closed ones as filled dots. */
  open: z.tuple([z.boolean(), z.boolean()]).default([false, false]),
  /** Hide the endpoint dots (useful when pieces join continuously). */
  endpoints: z.boolean().default(true),
  /** Raise this for wildly oscillating functions such as sin(1/x). */
  samples: z.number().int().positive().default(600),
});

const viewSchema = z.object({
  x: z.tuple([z.number(), z.number()]),
  y: z.tuple([z.number(), z.number()]),
});

/** A graph of a real function. Covers most single-variable counterexamples. */
export const functionSceneSchema = z.object({
  type: z.literal('function'),
  view: viewSchema,
  pieces: z.array(pieceSchema).min(1),
  marks: z.array(markSchema).default([]),
});

/**
 * Escape hatch for anything a function graph cannot show (sequences,
 * sets in the plane, metric spaces…). `component` must be registered in
 * src/figures/registry.ts.
 */
export const customSceneSchema = z.object({
  type: z.literal('custom'),
  component: z.string(),
  props: z.record(z.string(), z.unknown()).default({}),
});

export const sceneSchema = z.discriminatedUnion('type', [functionSceneSchema, customSceneSchema]);

export const figureSchema = z.object({
  scene: sceneSchema,
  caption: z.string().optional(),
});

/* ───────────────────────── Map of Analysis ───────────────────────── */

/**
 * One node of the concept map (src/content/map/concepts.yaml).
 * The map is the single source of truth for how results depend on each other.
 */
export const conceptSchema = z.object({
  /** kebab-case; if a theorem file has the same name, the node links to its page. */
  id: z.string().regex(/^[a-z][a-z0-9-]*$/, 'ids are lowercase-kebab-case'),
  title: z.string(),
  kind: z.enum(['axiom', 'definition', 'theorem']),
  unit: z.enum(UNIT_IDS),
  /** The precise statement or definition (rich text with $math$). */
  statement: z.string(),
  /** Optional one-line intuition, shown under the statement. */
  why: z.string().optional(),
  /** Where it comes from, e.g. "Lecture 8 · Thm 34.4". */
  source: z.string().optional(),
  /**
   * Concepts this one is built on: the results a standard proof uses, or the
   * notions a definition is made from. Drawn as arrows into this node.
   */
  requires: z.array(z.string()).default([]),
  /** Other routes to the same result (listed in the panel, not drawn). */
  alsoFrom: z.array(z.string()).default([]),
});

export type Concept = z.infer<typeof conceptSchema>;

/* ───────────────────────── Theorems ───────────────────────── */

export const counterexampleSchema = z.object({
  /**
   * The counterexample, as one piece of prose: the object, and exactly which
   * part of the conclusion is false once it is on the table. Shown without a
   * heading, so it reads as the answer to "what breaks?".
   */
  text: z.string(),
  /**
   * Optional: the reasoning, held back until the student asks for it. When
   * present, `text` is only the object (the first click shows it) and the
   * second click shows `text` and `why` together, as one paragraph.
   */
  why: z.string().optional(),
  /** Optional: a nudge shown before the reveal. */
  hint: z.string().optional(),
  figure: figureSchema.optional(),
});

export const hypothesisSchema = z.object({
  /** Used in `statement` as [[id]] and in proof steps' `uses`. */
  id: z.string().regex(/^[a-z][a-z0-9-]*$/, 'ids are lowercase-kebab-case'),
  /** The words that appear inside the statement, e.g. "continuous". */
  label: z.string(),
  /**
   * One line saying what the hypothesis means precisely. Kept as a note for
   * the author; the site does not show it, to keep the statement uncluttered.
   */
  meaning: z.string().optional(),
  /**
   * True when this hypothesis is not one of the ones the site asks you to
   * drop: it stays plain text in the statement, with no switch. Used where
   * the drop would repeat one already made on another page (dropping
   * continuity, say, which half a dozen theorems share).
   */
  fixed: z.boolean().default(false),
  counterexample: counterexampleSchema.optional(),
  /**
   * Use instead of `counterexample` if dropping this hypothesis does NOT
   * break the theorem — explain why it is still true.
   */
  stillHolds: z.string().optional(),
});

export const proofStepSchema = z.object({
  text: z.string(),
  /** Hypothesis ids this step relies on. Dropping one marks the step as broken. */
  uses: z.array(z.string()).default([]),
});

export const theoremSchema = z
  .object({
    title: z.string(),
    /** One-sentence summary for cards on the home page. */
    short: z.string(),
    unit: z.enum(UNIT_IDS),
    /** Ordering within the unit (smaller first). */
    order: z.number().default(100),
    /**
     * planned → only a card on the home page.
     * draft   → page exists, marked as work in progress.
     * ready   → finished.
     */
    status: z.enum(['planned', 'draft', 'ready']).default('planned'),
    /**
     * The theorem exactly as stated in lecture, written as a sentence with
     * hypothesis slots, e.g.
     *   "Let $f$ be [[continuous]] on the [[closed]] interval $[a,b]$. Then [[conclusion]]."
     * This is the only statement on the page: the hypotheses are dropped from it.
     */
    statement: z.string().optional(),
    /** The conclusion, inserted where [[conclusion]] appears. */
    conclusion: z.string().optional(),
    /** Where the statement and proof come from, e.g. "Lecture 8 · Thm 34.4". */
    source: z.string().optional(),

    hypotheses: z.array(hypothesisSchema).default([]),

    /** The picture shown when every hypothesis holds. */
    example: figureSchema.optional(),

    proof: z
      .object({
        /**
         * A paragraph on what makes the proof work. Kept as an author note;
         * the site does not show it, so the page stays on the counterexamples.
         */
        idea: z.string().optional(),
        /**
         * Where the proof comes from when it is not simply the lecture's, e.g.
         * "Not proved in lecture; supplied here." Shown above the steps.
         */
        note: z.string().optional(),
        steps: z.array(proofStepSchema).default([]),
      })
      .optional(),
  })
  .superRefine((t, ctx) => {
    const ids = new Set(t.hypotheses.map((h) => h.id));
    if (ids.size !== t.hypotheses.length) {
      ctx.addIssue({ code: 'custom', message: 'Two hypotheses share the same id.' });
    }
    for (const m of t.statement?.matchAll(/\[\[([a-z0-9-]+)\]\]/g) ?? []) {
      if (m[1] !== 'conclusion' && !ids.has(m[1])) {
        ctx.addIssue({ code: 'custom', message: `statement uses [[${m[1]}]] but no hypothesis has that id.` });
      }
    }
    // The reverse: a hypothesis that never appears in the statement would have no switch.
    for (const h of t.hypotheses) {
      if (t.statement && !t.statement.includes(`[[${h.id}]]`)) {
        ctx.addIssue({ code: 'custom', message: `hypothesis "${h.id}" is never placed in the statement as [[${h.id}]], so it cannot be dropped.` });
      }
    }
    t.proof?.steps.forEach((s, i) =>
      s.uses.forEach((u) => {
        if (!ids.has(u)) {
          ctx.addIssue({ code: 'custom', message: `proof step ${i + 1} uses "${u}", which is not a hypothesis id.` });
        }
      }),
    );
  });

export type Mark = z.infer<typeof markSchema>;
export type Piece = z.infer<typeof pieceSchema>;
export type FunctionScene = z.infer<typeof functionSceneSchema>;
export type CustomScene = z.infer<typeof customSceneSchema>;
export type Scene = z.infer<typeof sceneSchema>;
export type Figure = z.infer<typeof figureSchema>;
export type Hypothesis = z.infer<typeof hypothesisSchema>;
export type ProofStep = z.infer<typeof proofStepSchema>;
export type Theorem = z.infer<typeof theoremSchema>;
