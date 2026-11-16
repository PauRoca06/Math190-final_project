# Writing

`counterexamples.tex` is where the writing happens. It is a plain LaTeX file with the
skeleton of all 28 theorems already laid out — statement printed for reference, one block
per hypothesis — and empty slots to fill in.

```bash
cd writing && pdflatex counterexamples.tex
```

Every empty slot prints a red **to write**, so the PDF is also the to-do list: compile it
and see what is left. 28 ideas, 46 counterexamples, 28 essays.

## The loop

1. Fill in a few blocks, week by week, in whatever order suits revision.
2. Commit, or just say which theorems are ready.
3. They get typed into `src/content/theorems/<id>.md`, with the figures drawn from the
   `\sketch{...}` description, and the page's `status` moves from `draft` to `ready`.

Nothing in this folder is read by the site. It is the paper the site is typed up from, so
nothing here can break the build.

## What goes in each slot

| Slot | What |
|---|---|
| `\idea{}` | The paragraph before the proof: the strategy, in the words you would say out loud. Not the steps. |
| `\object{}` | The counterexample itself, in one line. It becomes the heading on the page, so it is a name and not a sentence. |
| `\fails{}` | Which part of the conclusion is now false, and why — mentioning in passing that the other hypotheses still hold, which is what makes it a counterexample and not just a bad example. |
| `\sketch{}` | Optional. What the picture should show, in words. The figure is drawn from this. |
| `\matters{}` | The essay at the foot of the page: where the result sits in the course. |

If a hypothesis can be dropped and the theorem still holds, replace `\object` and `\fails`
with a single `\holds{...}` saying why it survives.

Two more macros exist but are not laid out in the skeleton, for the cases that earn them:
`\others{...}`, a paragraph of its own on why the other hypotheses still hold, printed
between the name and what fails; and `\hint{...}`, one line shown before the answer, for
the student who wants to try first.

Full notes on how each field is rendered on the site are in `../AUTHORING.md`.
