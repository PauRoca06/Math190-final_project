# Writing content

Everything on the site is plain text. There are two content files to know about:

- **The map** — `src/content/map/concepts.yaml`. The theorems from the lectures, and the
  definitions they are built on, with what each one rests on. A few results too trivial to
  study were left out on purpose (De Morgan, Thm 3.3, and $1/n \to 0$, which is immediate
  from the Archimedean Property). Git still has them if you want one back.
- **Theorem pages** — one Markdown file per theorem in `src/content/theorems/`. The
  interactive "drop a hypothesis" pages. **Every theorem on the map has one**, with its
  statement and proof already written.

A theorem page and its map node share an id (the file name), and the build refuses to
start if a theorem file has no map node. Where both give a `source`, the page's is the one
shown everywhere, including on the map.

**Everything here is taken from the Math 171 lecture notes**, and each statement carries
the lecture and theorem number it came from. Where the lectures prove something
differently from a textbook, the lectures win — otherwise the map would be describing
someone else's course.

**Where a page departs from the lecture, it says so** in `proof.note`, shown in an amber box
above the proof. That covers three cases: a result the lecture states without proving, so
the proof is supplied; a proof the lecture only sketches; and a correction of something the
lecture gets wrong. Every such note is a place to check against your own understanding.

---

## Which theorems are on the site

**`src/data/core.ts`** lists the theorems the site is built around: at least one from every
lecture, each with a line saying why it made the cut. Only those get a page, a line in the
contents and a card on the map. The map keeps every axiom, plus every definition a selected
theorem is built on. Where a theorem left out sat between two that stay, the arrow is drawn
straight through it.

The other theorem files are kept, unchanged. To bring one back, add its id to `CORE`;
to drop one, delete its line. Nothing else needs editing, and the build fails with a clear
message if an id is misspelt.

## What is left to do

The statements, the proofs, and the dependency arrows are in place. What is missing, on
every page in the selection, is the part the site exists for:

| What | Where | Who |
|---|---|---|
| A counterexample for each droppable hypothesis | `counterexample` | **you** |
| Or an explanation of why the theorem survives | `stillHolds` | **you** |
| A picture of the counterexample | `counterexample.figure` | **you** |
| A picture of the theorem working | `example` | **you** |

**A counterexample is revealed in two steps.** `counterexample.text` is the object alone
(the sequence, the function, the set), and `counterexample.why` is the rest of the
paragraph. The first click shows the object and asks the student what now fails; the
second shows `text` and `why` together, as one paragraph, with the figure, and only then
is the conclusion marked false. So cut the paragraph at a sentence boundary, right after
the object is on the table, and write it so the two halves read as one. Without a `why`,
the whole counterexample shows on the first click. In `writing/counterexamples.tex` the two
halves are printed together, as one `\counterexample`.

Neither `proof.idea` nor the Markdown body below the frontmatter is shown on the site;
both are kept as author notes, so the page stays on the counterexamples.

**Draft it on paper first if you prefer.** `writing/counterexamples.tex` is a LaTeX file
with the skeleton of all 24 theorems that have something to drop — statement printed for
reference, one block per hypothesis to drop, empty slots that print a red *to write* until they are filled. Fill it in week
by week and the pages get typed up from it. See `writing/README.md`.

Until you add them, dropping a hypothesis still works: the student is asked to predict,
and the proof steps that used that hypothesis turn red. The conclusion stays marked
"unknown" rather than "false", because the site will not claim a theorem breaks before it
can show why.

### The 29 droppable hypotheses

The 24 theorems of `CORE` have 46 hypotheses between them, but 17 of those drops are
not worth a reader's time, and carry `fixed: true`. They stay in the frontmatter with their
`meaning` and their proof-step tags, but the statement prints them as ordinary words rather
than a switch, so no reader clicks into a dead end. A drop is fixed when it is one of these:

- **A repeat** of one made on another page: six theorems have a `continuous` to take away.
- **Vacuous**: taking it away leaves no hypothesis at all, or a symbol with no meaning.
- **A change of setting**: "real", "$\mathbb{R}$", "$\mathbb{R}^n$". Dropping these asks the
  reader to invent a different number system or space before they can even start, and the
  answer is always the same idea ($\mathbb{Q}$ has holes), which the ℚ is Not Complete page
  already makes.

The remaining **29** are the ones to write: 28 counterexamples, and one (Taylor's
continuity of $f^{(k+1)}$) where the theorem survives and the job is to say why.

Every drop must also be well-posed: once the chip is struck, the sentence must still mean
something, and must not assert the dropped hypothesis anyway. Watch for notation that
smuggles it back in — $[a,b]$ is closed and bounded, $X_1, \dots, X_N$ is finite — and for a
symbol defined inside the chip.

### Notation

One way of writing each thing, on every page and every map card:

- **Introduce every symbol** before using it: $x$, $L$, $k$, the metric $d$, the space $M$.
  A statement is read on its own, so a symbol defined on another page is undefined here.
- **Series:** $\sum_{n=1}^\infty a_n$, with the limits, every time in a statement (proofs may
  shorten to $\sum a_n$). Partial sums are $s_n = a_1 + \cdots + a_n$, lower-case.
- **Limits:** $\lim_{n \to \infty} a_n$ and $\limsup_{n \to \infty}$, with the subscript.
- **Sequences:** $\{a_n\}$, without $_{n=1}^\infty$. Subsequences are $\{a_{f(k)}\}$, with $f$
  strictly increasing and the index $k$.
- **Quantifiers:** "for every $n$", not "for all $n \in \mathbb{N}$".
- **One index per sum:** never $\sum |a_k| \le \sum |b_n|$ for the same running index.

To bring one back, delete its `fixed: true`; to retire another, add it. The contents
page, the colours and the counts all follow from the flag. A theorem left with no
droppable hypothesis belongs in `MAP_ONLY`, not `CORE`.

Change `status: draft` to `status: ready` when a page is finished.

---

## Anatomy of a theorem page

Each page opens with the theorem exactly as stated in lecture, with the hypotheses as
switches you can drop. There is no second, informal statement.

```yaml
---
title: Extreme Value Theorem
short: One sentence for the card on the home page.
unit: continuity        # an id from src/data/units.ts: reals, sequences, … integration
order: 3                # position within the unit
status: draft           # planned | draft | ready

source: Lecture 8 · Thm 34.4    # shown beside the statement

# The lecture's statement. [[id]] becomes a switch; [[conclusion]] is the conclusion.
statement: >-
  Let $f : [a,b] \to \mathbb{R}$ be [[continuous]] on the [[closed]], [[bounded]]
  interval $[a,b]$. Then [[conclusion]].
conclusion: >-
  there exist $c, d \in [a,b]$ with $f(c) \le f(x) \le f(d)$ for every $x \in [a,b]$

hypotheses:
  - id: closed           # lowercase-kebab-case; used in [[closed]] and in proof `uses`
    label: closed        # the words that appear in the statement
    meaning: The interval $[a,b]$ contains both of its endpoints.

    # ── YOUR PART ──────────────────────────────────────────────────────────
    counterexample:
      text: |
        The whole counterexample, as one piece of prose: the object, and
        exactly which part of the conclusion is false once it is on the
        table — saying in passing that the other hypotheses still hold.
        It is printed with no heading above it.
      hint: Remove one endpoint and put an asymptote there.   # optional
      figure: { … see below … }

  - id: some-hypothesis
    label: …
    stillHolds: |        # use INSTEAD of counterexample if the theorem survives
      Why the conclusion is still true without it.

  - id: another-hypothesis
    label: …
    fixed: true          # not one of the 30: stays plain text, with no switch

example:                 # the figure shown when every hypothesis holds
  scene: { … }
  caption: …

proof:
  steps:
    - text: |
        Step text with $math$.
      uses: [closed, bounded]   # → this step turns red when one of them is dropped
  note: >-              # optional: say how the proof departs from the lecture
    Stated in lecture without proof; the argument below is the standard one.
---
```

### Phrase the statement so every hypothesis is visible

The statement is the lecture's, but write it so each hypothesis is a phrase you can
cross out. The lectures often hide hypotheses inside notation — "let $f : [a,b] \to
\mathbb{R}$ be continuous" buries *closed* and *bounded* in the symbol $[a,b]$ — so name
them: "continuous on the [[closed]], [[bounded]] interval $[a,b]$". Same theorem, with
the moving parts exposed.

### Write proofs in words, not symbols

A proof on the page is prose. Symbols belong inside formulas; the connecting tissue is
English:

| Don't write | Write |
|---|---|
| $\Rightarrow$ / $\Leftarrow$ as a direction marker | **If the sequence converges, it is bounded.** |
| $\forall \varepsilon > 0\ \exists N$ s.t. … | for every $\varepsilon > 0$ there is an index $N$ such that … |
| NTS, iff, w.r.t. | we need to show, if and only if, with respect to |
| $A \Rightarrow B$ in a sentence | so, therefore, which gives |

Keep $\le$, $\ge$, $\ne$ and the formulas themselves — those *are* the mathematics.

### Say what a cited theorem says

Never cite a result by number alone. The reader should be able to follow the proof
without going to look it up, so give the number *and* a clause saying what it says:

> By Thm 43.8 — a closed subset of a compact space is compact — the set $C$ is compact.

> **If the sequence converges, it is bounded.** This is Thm 13.2, which says that every
> convergent sequence is bounded: past some index the terms all sit within $1$ of the
> limit, and the finitely many earlier terms have a largest size.

The number stays so the reader can find the original; the gloss is what makes the proof
readable straight through.

### Tag a step where the hypothesis is first used

A step's `uses` lists the hypotheses **that step itself invokes** — not ones it depends on
only through an earlier step. Dropping a hypothesis then lights up exactly the places a
reader should attack: the first step that would fail.

> In the proof that infima exist, "the reflected set is not empty" uses *non-empty*, "it is
> bounded above" uses *bounded below*, and "so it has a least upper bound" uses *ℝ*
> (completeness). The later steps that build on these are not tagged.

The build checks that every hypothesis appears in the statement as `[[id]]`, so each one
has a switch.

### Results with no hypotheses

Some results have nothing to drop — $\sqrt2$ is irrational, limits are unique. Write
`hypotheses: []`; the page then shows the statement and proof with a short note in place of
the switches.

### The order of hypotheses sets their colours

The 1st hypothesis is blue, the 2nd amber, the 3rd teal, then magenta, violet, olive.
They are defined in `src/styles/tokens.css`, and each hypothesis keeps its colour in the
statement, the figure and the proof tags. **List them in the order they appear in the
claim**, so the colours run left to right as the sentence is read.

---

## Text formatting (in any frontmatter text field)

| Write | Get |
|---|---|
| `$x_n \to x$` | inline math |
| `$$\sum_{n} a_n$$` | display math |
| `**bold**`, `*italic*`, `` `code` `` | formatting |
| blank line | new paragraph (in multi-line fields) |
| `\$` | a literal dollar sign |

### ⚠️ YAML gotchas — read this once

These are the only things that will waste your time.

1. **A value containing `": "` must go in a `>-` or `|` block.** This is by far the most
   common break:
   ```yaml
   why: >-
     A series is not a new object: it is a sequence of partial sums.
   ```
2. **Inside `"double quotes"`, double every backslash**: `"$\\sup f = 1$"`. This mostly
   matters in the one-line `{ … }` figure marks.
3. **`null`, `yes`, `no`, `on`, `off`, `y`, `n` are not strings.** (This has bitten twice
   already — use `to-zero` rather than `null`.) Never use them as a
   hypothesis `id` — YAML turns them into booleans or nothing.
4. A line starting with `[`, `{`, `*`, `&`, `!`, `|`, `>`, `%` or `@` needs quotes or a block.

In a `|` block, backslashes are literal, so LaTeX can be pasted as-is. When in doubt, use `|`.

---

## Figures

A figure is a `scene` plus an optional `caption`.

### `type: function` — graphs of real functions (most counterexamples)

```yaml
figure:
  scene:
    type: function
    view: { x: [-0.2, 1.6], y: [-0.6, 7] }      # the visible window
    pieces:                                       # one or more pieces of the graph
      - { f: "1/x", from: 0, to: 1, open: [true, false], samples: 900 }
    marks:                                        # optional annotations, see below
      - { kind: interval, from: 0, to: 1, open: [true, false], label: "$I=(0,1]$" }
  caption: The missing endpoint is where the maximum would have to be.
```

**`f`** is a JavaScript expression in `x`. Everything on `Math` is available without
`Math.`: `sin(x)`, `exp(-x)`, `abs(x)`, `floor(x)`, `sqrt(x)`, `PI`. Powers are `x**2`.
Quick case splits use the ternary operator: `"x < 0 ? 0 : x**2"`.

**Pieces**: `from`/`to` set the domain of the piece, and `open: [left, right]` draws
hollow or filled endpoint dots. Use several pieces for a jump discontinuity. Set
`endpoints: false` to hide the dots, and raise `samples` for fast oscillation
(`sin(1/x)` wants about 4000).

**Marks**:

| kind | fields | draws |
|---|---|---|
| `point` | `x`, `y` (omit → f(x)), `open`, `label` | a dot |
| `hline` | `y`, `label` | dashed horizontal line (a sup, an inf, a target value) |
| `vline` | `x`, `label` | dashed vertical line |
| `interval` | `from`, `to`, `open: [l, r]`, `label` | thick bar on the x-axis (a domain) |
| `note` | `x`, `y`, `text`, `place` | floating text |

Every mark takes an optional `tone`: `accent` (the dropped hypothesis's colour, the
default), `fail` (red), `ok` (green) or `muted` (grey). Labels may contain `$math$`.

### `type: custom` — anything else

For sequences, sets in the plane, or metric-space pictures, write a React component in
`src/figures/custom/`, register it in `src/figures/registry.ts`, and use it:

```yaml
scene:
  type: custom
  component: SequenceDots
  props: { term: "(-1)**n * (1 + 1/n)", count: 30, view: { x: [0, 31], y: [-2.2, 2.2] } }
```

`SequenceDots` already exists and is short enough to copy.

---

## The map

`src/content/map/concepts.yaml` is one list. Each entry:

```yaml
- id: heine-cantor                  # kebab-case; same as the theorem file name, if there is one
  title: Heine–Cantor Theorem
  kind: theorem                     # axiom | definition | theorem
  unit: compactness                 # which band of the map it sits in
  source: Lecture 13 · Thm 44.5
  statement: >-
    A continuous function on a compact metric space is uniformly continuous.
  why: >-                           # optional one-line intuition
    …
  requires: [compactness, uniform-continuity]   # arrows INTO this node
  alsoFrom: [some-other-id]         # optional: another route, listed but not drawn
```

**What an arrow means:** `A → B` means the lecture's proof of B uses A, or B is defined
in terms of A. Keep `requires` to *direct* dependencies — the map works out the indirect
ones itself.

**Layout is automatic.** Bands follow the lecture order; inside a band a node sits below
its deepest requirement, and the order within a row is chosen to keep connected nodes
close. You never position anything by hand.

**The build checks the map** and stops with a clear message if an id doesn't exist, there
is a cycle, something requires a concept from a later unit, or a theorem file has no node.

---

## Checklist for a finished page

- [ ] Statement and proof match the lecture, and `source` names the lecture and theorem
- [ ] Every hypothesis has a `meaning`
- [ ] Every hypothesis has a `counterexample` **or** a `stillHolds`
- [ ] Each counterexample says, somewhere, why the *other* hypotheses still hold
- [ ] Each proof step lists the hypotheses it invokes, in `uses`
- [ ] Every cited result says what it states, not just its number
- [ ] Any departure from the lecture is explained in `proof.note`
- [ ] The figure shows the failure at a glance, with a label on the exact spot
- [ ] `status: ready`

---

## Troubleshooting

- **The build stops with a YAML error.** Nine times in ten, a value contains `": "`. Put it
  in a `>-` block. The error names the file and the line.
- **You changed `src/content/schema.ts` and the dev server ignores the new field.** The
  dev server caches the compiled schema. Stop it, delete the `.astro` folder and
  `node_modules/.astro`, and start it again. A full `npm run build` is never affected.
- **A formula shows as red text.** KaTeX could not parse it; the red text is the source.
