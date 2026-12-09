# Sine Qua Non

**The hypotheses of real analysis, and what breaks without them.**

### → [pauroca06.github.io/Math190-final_project](https://pauroca06.github.io/Math190-final_project/)

An interactive companion to Stanford's Math 171 (real analysis). Each theorem is written with
its hypotheses as switches: remove one, try to find a counterexample, then check yours
against the one on the page.

Math 190 Final Project · Pau Roca · Autumn 2026

---

## Using the site

The **[Theorems](https://pauroca06.github.io/Math190-final_project/theorems/)** page lists **25 theorems in the order of the course**. Pick one.

1. **Read the statement.** Each coloured phrase is a hypothesis; the underlined part is the
   conclusion.
2. **Click a hypothesis to remove it.** The site asks you to think of an example where every
   other hypothesis still holds but the conclusion fails. Stuck? The proof below the statement
   shows which steps used that hypothesis.
3. **Show the counterexample.** You first see only the object (a sequence, a function, a set),
   so you can work out for yourself what goes wrong. One more click shows the full argument,
   with a figure where one helps (figures stay hidden until then, so they cannot give the
   answer away), and the broken proof steps turn red.

Press **Esc**, or click the hypothesis again, to put it back.

The **[Map of Analysis](https://pauroca06.github.io/Math190-final_project/map/)** shows the
course's central definitions and theorems, with an arrow from X to Y when the proof of Y uses
X. It fills the window: drag to move, pinch or Ctrl/⌘ + scroll to zoom, jump between units
I–VIII on the left, search with `/`, and click a result to see what it rests on and what it
leads to. It covers the main results, not every one.

The **[About](https://pauroca06.github.io/Math190-final_project/about/)** page explains who the
site is for, why it is built around counterexamples, how the theorems were chosen, and how AI
was used.

## What is in this repository

| Where | What |
|---|---|
| [`src/content/theorems/`](src/content/theorems/) | **The mathematics.** One Markdown file per theorem: statement, hypotheses, counterexamples, figures, proof. |
| [`src/content/map/concepts.yaml`](src/content/map/concepts.yaml) | The Map of Analysis: every concept and the results it is built on. |
| [`src/data/core.ts`](src/data/core.ts) | Which theorems get a page, and why each was chosen. |
| [`writing/counterexamples.tex`](writing/counterexamples.tex) | All 29 counterexamples, and the one hypothesis the theorem survives without, in one LaTeX document ([PDF](writing/counterexamples.pdf)). |
| [`AUTHORING.md`](AUTHORING.md) | How to write or edit a theorem page. No code needed. |
| [`DESIGN.md`](DESIGN.md) | The look of the site and where each idea came from. |
| `src/` (everything else) | The website code: Astro, React and KaTeX. |

**Sources.** Every statement and proof follows the Math 171 lectures (Filippo Gaia, Stanford,
Autumn 2026, lectures 1–18), and each carries its lecture and theorem number. The course text is Johnsonbaugh and Pfaffenberger,
*Foundations of Mathematical Analysis* (Marcel Dekker, 1981).

## Running it yourself

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev        # open http://localhost:4321/Math190-final_project/
```

`npm run build` makes the static site in `dist/`. Every push to `main` builds the site and
publishes it to GitHub Pages ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml));
the build fails if any theorem file is invalid, so a broken edit never goes live.

## Editing or adding a theorem

Open its file in [`src/content/theorems/`](src/content/theorems/) and edit the text: it is
plain Markdown with `$math$`. [AUTHORING.md](AUTHORING.md) explains every field. To give a new
theorem a page, add its id to [`src/data/core.ts`](src/data/core.ts).

<details>
<summary><strong>How the code is organised</strong></summary>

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

</details>
