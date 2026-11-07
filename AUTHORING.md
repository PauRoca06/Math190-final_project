# Writing content

There are two kinds of content, both plain text files:

- **The Map of Analysis**: `src/content/map/concepts.yaml`. Every axiom, definition and theorem,
  and what it is built on. See [The map](#the-map) below.
- **Theorem pages**: one Markdown file per theorem in `src/content/theorems/`. This is where the
  interactive "drop a hypothesis" pages live.

A theorem page and its map node share an id (the file name), and the build checks that every
theorem file has one. The page's "Where this fits" section is read from the map.

---

# Writing a theorem page

Every theorem is **one Markdown file** in `src/content/theorems/`. You never need to touch code to add
or edit a theorem. The file name becomes the URL:

```
src/content/theorems/mean-value-theorem.md  →  /theorems/mean-value-theorem
```

`extreme-value-theorem.md` is the complete reference example. Copy it and edit.

---

## The workflow

| Step | You write | Status |
|---|---|---|
| 1. Plan it | `title`, `short`, `unit`, `order` (+ a node on the map with the same id) | `planned` (card on the home page only) |
| 2. State and prove it (from the book) | `statement`, `conclusion`, `hypotheses` (id/label/meaning), `formal`, `source`, `proof` | `draft` (page goes live, marked Draft) |
| 3. Break it (your own work) | a `counterexample` (or `stillHolds`) for each hypothesis, with a `figure` | `draft` |
| 4. Polish | context essay in the body, captions, hints | `ready` |

If you make a mistake (wrong id, missing field), `npm run dev` / `npm run build` stops with a message
saying exactly which file and field is wrong.

---

## Anatomy of a file

```yaml
---
title: Extreme Value Theorem
short: One sentence for the home-page card.
unit: continuity            # sequences | series | continuity | metric | differentiation | integration
order: 2                    # position within the unit
status: draft               # planned | draft | ready

# The interactive sentence. [[id]] becomes a toggle; [[conclusion]] is the conclusion.
statement: >-
  If $f$ is [[continuous]] on a [[closed]] and [[bounded]] interval $I$,
  then [[conclusion]].
conclusion: $f$ attains a maximum and a minimum on $I$

formal: |                    # exact textbook statement
  Let $f : [a,b] \to \mathbb{R}$ be continuous. Then …
source: "Johnsonbaugh & Pfaffenberger, Theorem 22.3"

hypotheses:
  - id: closed               # lowercase-kebab-case; used in [[closed]] and in proof `uses`
    label: closed            # the words shown in the sentence
    meaning: $I$ contains its endpoints.
    counterexample:
      title: $f(x) = 1/x$ on $(0,1]$
      hint: Remove one endpoint and put an asymptote there.     # optional
      construction: |
        Why it satisfies every OTHER hypothesis.
      fails: |
        Exactly which part of the conclusion fails.
      figure: { … see below … }

  - id: something-unneeded
    label: …
    stillHolds: |            # use INSTEAD of counterexample if the theorem survives
      Why the conclusion is still true.

example:                     # the figure when every hypothesis holds
  scene: { … }
  caption: …

proof:
  idea: |
    The one-paragraph intuition.
  steps:
    - text: |
        Step text with $math$.
      uses: [bounded]        # hypotheses this step needs → it turns red when one is dropped
---

Anything down here (the Markdown body) is rendered as the context essay at the bottom of the page.
Use it for "why it matters", history, and links to other theorems. `$…$` and `$$…$$` work here too.
```

### The order of hypotheses sets their colours

The 1st hypothesis is blue, the 2nd amber, the 3rd teal, then magenta, violet, olive. The colours
are defined in `src/styles/tokens.css`.

---

## Text formatting (in any frontmatter text field)

| Write | Get |
|---|---|
| `$x_n \to x$` | inline math |
| `$$\sum_{n} a_n$$` | display math |
| `**bold**`, `*italic*`, `` `code` `` | formatting |
| blank line | new paragraph (in multi-line fields) |
| `\$` | a literal dollar sign |

### ⚠️ YAML gotchas (read this once!)

1. **Use `|` or `>-` for anything with LaTeX backslashes or colons.**
   Inside a `|` block, backslashes are literal, so you can paste LaTeX as-is.
   ```yaml
   meaning: >-
     $I$ has no gaps: if $s < t$ are in $I$ …     # the ": " would break an unquoted line
   ```
2. **Inside `"double quotes"`, double every backslash**: `"$\\sup f = 1$"`.
   (This mostly matters in the one-line `{ … }` marks of figures.)
3. A line that starts with `[`, `{`, `*`, `&`, `!`, `|`, `>`, `%` or `@` needs quotes or `|`.

---

## Figures

A figure is a `scene` plus an optional `caption`.

### `type: function`: graphs of real functions (most counterexamples)

```yaml
figure:
  scene:
    type: function
    view: { x: [-0.2, 1.6], y: [-0.6, 7] }        # visible window
    pieces:                                         # one or more pieces of the graph
      - { f: "1/x", from: 0, to: 1, open: [true, false], samples: 900 }
    marks:                                          # optional annotations, see below
      - { kind: interval, from: 0, to: 1, open: [true, false], label: "$I=(0,1]$" }
  caption: The missing endpoint is where the maximum would have to be.
```

**`f`** is a JavaScript expression in `x`. Everything on `Math` is available without `Math.`:
`sin(x)`, `exp(-x)`, `abs(x)`, `floor(x)`, `sqrt(x)`, `PI`. Write powers as `x**2`.
Use the ternary operator for quick case splits: `"x < 0 ? 0 : x**2"`.

**Pieces**: `from`/`to` set the domain of the piece. `open: [left, right]` draws hollow (open) or
filled (closed) endpoint dots. Use several pieces for jump discontinuities. Set `endpoints: false`
to hide the dots. Raise `samples` for fast oscillation (`sin(1/x)` needs about 4000).

**Marks**:

| kind | fields | draws |
|---|---|---|
| `point` | `x`, `y` (omit → f(x)), `open`, `label` | a dot |
| `hline` | `y`, `label` | dashed horizontal line (sup, inf, a target value…) |
| `vline` | `x`, `label` | dashed vertical line |
| `interval` | `from`, `to`, `open: [l, r]`, `label` | thick bar on the x-axis (a domain) |
| `note` | `x`, `y`, `text`, `place` | floating text |

Every mark takes an optional `tone`: `accent` (the dropped hypothesis's colour, the default for points
and intervals), `fail` (red), `ok` (green) or `muted` (grey). Labels may contain `$math$`.

### `type: custom`: anything else

For sequences, sets in the plane, metric spaces and so on, write a React component in
`src/figures/custom/`, register it in `src/figures/registry.ts`, and use it:

```yaml
scene:
  type: custom
  component: SequenceDots
  props: { term: "(-1)**n * (1 + 1/n)", count: 30, view: { x: [0, 31], y: [-2.2, 2.2] } }
```

`SequenceDots` already exists and is a short example to copy.

---

## Checklist for a finished page

- [ ] Statement and proof copied from a cited source (`source` filled in)
- [ ] Every hypothesis has a `meaning`
- [ ] Every hypothesis has a `counterexample` **or** a `stillHolds`
- [ ] Each counterexample explains why the *other* hypotheses still hold
- [ ] Each proof step lists the hypotheses it `uses`
- [ ] The figure shows the failure at a glance (a label on the exact spot)
- [ ] `status: ready`

---

# The map

`src/content/map/concepts.yaml` is one list. Each entry:

```yaml
- id: heine-cantor                  # kebab-case; same as the theorem file name, if there is one
  title: Heine–Cantor Theorem
  kind: theorem                     # axiom | definition | theorem
  unit: metric                      # which band of the map it sits in (see src/data/units.ts)
  statement: >-
    A continuous function on a compact metric space is uniformly continuous.
  why: >-                           # optional one-line intuition
    …
  requires: [compactness, uniform-continuity]   # arrows INTO this node
  alsoFrom: [some-other-id]         # optional: another route, listed but not drawn
```

**What an arrow means:** `A → B` means a standard proof of B uses A, or B is defined in terms of A.
Keep `requires` to *direct* dependencies. The map works out the indirect ones itself, which is how
it can say that the Fundamental Theorem of Calculus rests on 13 concepts.

**Layout is automatic.** Bands follow the course order. Inside a band, a node sits one row below
its deepest requirement from the same band, and the order within a row is chosen to keep connected
nodes close. You never place anything by hand.

**The build checks the map** and stops with a clear message if:
- an id in `requires` or `alsoFrom` doesn't exist,
- there is a cycle (A needs B needs A),
- something requires a concept from a *later* unit (move one of them, or use `alsoFrom`),
- a theorem file has no map node.
