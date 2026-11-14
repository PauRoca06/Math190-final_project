# Sine Qua Non

**The hypotheses of real analysis, and what breaks without them.**

An interactive website for Stanford Math 171 students, with two ways in:

- **Map of Analysis** (`/map`): the theorems from the lectures, and the definitions they are
  built on, as one connected graph. Pick a concept to see its statement and light up everything it rests on and leads to.
- **Theorem pages** (`/theorems/…`): each theorem is a sentence whose hypotheses are switches. Drop
  one, predict what goes wrong, then see the counterexample and the exact proof step that fails.

Math 190 Final Project · Pau Roca

---

## Running it

Requires Node 22+.

```bash
npm install
npm run dev        # http://localhost:4321/Math190-final_project/
npm run build      # static site in dist/
npm run preview    # serve the built site
npm run check      # type-check everything
```

Every push to `main` runs `.github/workflows/deploy.yml`. Its build job always runs, and
fails if any content file is invalid, so it doubles as a check on edits. Its deploy job runs
only once GitHub Pages is switched on, which needs a plan that allows Pages for this repo:

1. *Settings → Pages → Source*: **GitHub Actions**.
2. *Settings → Secrets and variables → Actions → Variables*: add `PAGES_ENABLED` = `true`.

The site is then served at https://pauroca06.github.io/Math190-final_project/.

## Adding or editing a theorem

**See [AUTHORING.md](AUTHORING.md).** Theorems are plain Markdown files in
`src/content/theorems/`. No code is needed for statements, proofs, counterexamples or graphs.

## How the code is organised

```
src/
├── content/
│   ├── map/concepts.yaml      ← THE MAP: every concept and what it is built on
│   ├── theorems/*.md          ← THE CONTENT: one file per theorem (start here)
│   └── schema.ts              ← what fields a theorem file may have (validated at build)
├── content.config.ts          ← registers the theorems collection with Astro
│
├── data/
│   ├── core.ts                ← THE SELECTION: which theorems the site is built around
│   ├── site.ts                ← site name, tagline, audience
│   └── units.ts               ← course units in syllabus order
│
├── pages/                     ← one file per URL
│   ├── index.astro            ← home: title page, two ways in, contents
│   ├── map.astro              ← the Map of Analysis
│   ├── 404.astro              ← shown for any address that does not exist
│   ├── theorems/[slug].astro  ← a theorem page, with previous/next links in course order
│   └── about.astro            ← audience, sources, acknowledgements
│
├── components/
│   ├── layout/                ← Header, Footer
│   ├── home/                  ← CourseOutline (table of contents), TocEntry
│   ├── map/                   ← the Map of Analysis (React)
│   │   ├── ConceptMap.tsx        owns the state: selected / hovered / search
│   │   ├── MapNodeCard.tsx       one concept card
│   │   ├── MapEdges.tsx          the arrows (under and over the cards)
│   │   ├── ConceptPanel.tsx      side panel / bottom sheet
│   │   └── focus.ts              what lights up (pure helpers)
│   └── theorem/               ← the interactive explorer (React)
│       ├── TheoremExplorer.tsx   owns the state: dropped / revealed / hovered
│       ├── Statement.tsx         the sentence with hypothesis toggles
│       ├── Stage.tsx             figure + notes (all-hold / predict / counterexample)
│       ├── ProofSteps.tsx        numbered proof; steps light up or break
│       ├── MapContext.astro      "Where this fits", read from the map
│       ├── model.ts              pure helpers (no React)
│       └── Rich.tsx              renders $math$ / **bold** text
│
├── figures/                   ← the drawing engine
│   ├── FigureView.tsx         ← picks the right scene type
│   ├── plot/                  ← shared frame: axes, grid, scales, labels
│   ├── function/              ← `type: function` scenes (graphs + marks)
│   ├── custom/                ← hand-written figures (e.g. SequenceDots)
│   └── registry.ts            ← list of custom figures
│
├── lib/
│   ├── rich.ts                ← KaTeX + mini-Markdown renderer
│   ├── expr.ts                ← "1/x" → a JS function
│   ├── theorems.ts            ← load/sort/group theorems for pages
│   ├── graph.ts               ← map validation + automatic layout (pure)
│   ├── map.ts                 ← loads the map for pages (server side)
│   └── url.ts                 ← base-path-aware links
│
├── layouts/BaseLayout.astro   ← <head>, fonts, global CSS
└── styles/
    ├── tokens.css             ← ALL colours, fonts, spacing (+ dark mode)
    ├── base.css               ← typography, buttons, cards, badges
    ├── explorer.css           ← theorem explorer
    ├── map.css                ← Map of Analysis
    └── plot.css               ← figures
```

**Design rules:** content lives in `.md` and `.yaml` files, never in components. Colours live only
in `tokens.css`. Each hypothesis keeps one colour everywhere: chip, figure, proof tags.

**Source of the mathematics:** every statement, proof and dependency comes from the Math 171
lecture notes (Lectures 1–15), and carries the lecture and theorem number. The course units in
`src/data/units.ts` follow the lectures, which at Lecture 15 reach Rolle's Theorem; the Mean
Value Theorem and integration are not covered yet.

Where a page departs from the lecture — a proof the lecture omits, a sketch filled in, or a
correction of an error in the notes — it says so in a note above the proof.

## Stack

[Astro](https://astro.build) (static site) · React (interactive islands) · KaTeX (math) ·
hand-written SVG figures · Newsreader and Caveat (Google Fonts).

The look of the site and the reasons behind it are in [DESIGN.md](DESIGN.md).
