# Sine Qua Non

**The hypotheses of real analysis, and what breaks without them.**

An interactive website for Stanford Math 171 students. Every theorem is shown as a sentence whose
hypotheses are switches. Drop one, predict what goes wrong, then see the counterexample and the
exact proof step that fails.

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

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
One-time setup: in the repo, go to *Settings → Pages* and set *Source* to **GitHub Actions**.

## Adding or editing a theorem

**See [AUTHORING.md](AUTHORING.md).** Theorems are plain Markdown files in
`src/content/theorems/`. No code is needed for statements, proofs, counterexamples or graphs.

## How the code is organised

```
src/
├── content/
│   ├── theorems/*.md          ← THE CONTENT: one file per theorem (start here)
│   └── schema.ts              ← what fields a theorem file may have (validated at build)
├── content.config.ts          ← registers the theorems collection with Astro
│
├── data/
│   ├── site.ts                ← site name, tagline, audience
│   └── units.ts               ← course units in syllabus order
│
├── pages/                     ← one file per URL
│   ├── index.astro            ← home: hero + course map
│   ├── theorems/[slug].astro  ← a theorem page (generated for each draft/ready theorem)
│   └── about.astro            ← audience, sources, acknowledgements
│
├── components/
│   ├── layout/                ← Header, Footer
│   ├── home/                  ← CourseMap, TheoremCard
│   └── theorem/               ← the interactive explorer (React)
│       ├── TheoremExplorer.tsx   owns the state: dropped / revealed / hovered
│       ├── Statement.tsx         the sentence with hypothesis toggles
│       ├── Stage.tsx             figure + notes (all-hold / predict / counterexample)
│       ├── ProofSteps.tsx        numbered proof; steps light up or break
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
│   └── url.ts                 ← base-path-aware links
│
├── layouts/BaseLayout.astro   ← <head>, fonts, global CSS
└── styles/
    ├── tokens.css             ← ALL colours, fonts, spacing (+ dark mode)
    ├── base.css               ← typography, buttons, cards, badges
    ├── explorer.css           ← theorem explorer
    └── plot.css               ← figures
```

**Design rules:** content lives in `.md` files, never in components. Colours live only in
`tokens.css`. Each hypothesis keeps one colour everywhere: chip, figure, proof tags.

## Stack

[Astro](https://astro.build) (static site) · React (interactive islands) · KaTeX (math) ·
hand-written SVG figures · Newsreader and Inter (Google Fonts).
