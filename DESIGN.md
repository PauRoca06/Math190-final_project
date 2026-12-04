# Design notes

The look of the site, the reasons behind it, and the sites each idea came from.
Useful for the one-page statement, and for keeping new pages consistent.

## The problem with the first version

The first version used the default look of a web app: an off-white page, white cards with
soft shadows around everything, small uppercase grey labels, pill-shaped buttons, a hero
banner over two big "door" cards, and a grid of 73 theorem cards. None of it was wrong, but
none of it said *mathematics*, and none of it said *Math 171*. The cards also got in the way of
learning. A proof chopped into six boxes reads as six separate things rather than one argument.

## Where the ideas came from

| Site | What it does well | What I took |
|---|---|---|
| **Bartosz Ciechanowski** (ciechanow.ski) | Plain text column. The interactive figure is the only thing on the page with its own surface. | No cards. Only the interactive figure gets a frame. |
| **Distill** (distill.pub) | Figures are full-width plates; text is a calm serif column; notes live in the margin. | The figure as a *plate*; proof notes in the margin. |
| **Tufte CSS** | Sidenotes instead of boxes; hierarchy from type and space, not colour and borders. | "Uses" tags as margin notes beside each proof step; section labels in small capitals. |
| **Red Blob Games** | A personal voice; a table of contents a reader can scan in seconds. | A contents page instead of a card grid. |
| **Byrne's Euclid** (Oliver Byrne, 1847; Nicholas Rougeux's web edition) | Each part of a proof gets one colour, used in both the figure and the text. | Already the rule here: one hypothesis, one colour, everywhere. |
| **Mathigon** | Every page invites the reader to *do* something before reading on. | The prediction step stays the centre of the page. |
| **Textbooks (amsthm, the Stacks Project)** | "Theorem 34.4." as a bold run-in heading, "*Proof.*" in italics, ∎ at the end. | The same conventions, so the page reads like the course's own notes. |

## The direction: a lecture notebook

The personality comes from the Math 171 notes themselves. They are handwritten on grid paper:
section titles in **green**, statements in **black**, examples and proofs in **blue**, and
corrections in **red pen**.

- **Grid paper** is the surface of anything you can draw on or play with: the scratch area
  where you drop a hypothesis and look for a counterexample, and the map canvas. Everything else
  you read sits on plain paper. The grid is kept faint so text on it stays easy to read.
- **Green** marks the course's structure: the roman-numeral unit titles (I. Sets and the Real
  Numbers … VIII. The Riemann Integral), as in the notes.
- **Red pen** marks what breaks: a broken proof step gets a red italic note in the margin.
  Used for one meaning only, it reads as the teacher's pen rather than as decoration.
- **Hypothesis colours** (blue, amber, teal, magenta, violet, sienna) mean only
  one thing. Hovering a hypothesis now marks its proof steps like a highlighter pen.

## Rules that keep the learning first

1. **One surface per page that you can play with.** The statement and figure are what you
   interact with; everything else is plain text, so the eye knows where to go.
2. **Colour carries meaning, never decoration.** Hypotheses have their colours; red means "fails";
   green means "course structure". Nothing else is coloured.
3. **A proof reads as one argument.** Numbered steps in a single column, with no boxes around
   them. What each step uses sits in the margin, out of the way until you look for it.
4. **Typography over chrome.** Hierarchy comes from size, italics and small capitals, not from
   borders, shadows and badges.
5. **Scan, then dive.** The course outline is a table of contents (every theorem on one screen or
   two, with its lecture number) rather than 73 cards to scroll past.
6. **Plain paper.** White page, black ink, like a printed problem set; dark mode is the same
   page inverted, without a tint.

## Type

- **Computer Modern** for everything, the typeface of the formulas. Text and maths are set in
  the same face, so a statement reads as one sentence rather than prose with formulas pasted in.
  KaTeX already ships it, so the site loads no other web font.
- The system sans-serif only for tiny figure labels (axis ticks), where a serif at 11px blurs.

## Landing page and map (after Romain's feedback, December 2026)

- The landing page says what you do in two lines ("Remove a hypothesis. See why the theorem
  needs it.") and offers the two ways in, **Theorems** and **Map**, each with a small picture of
  what you will find there and a sentence of the same shape. (A live theorem on the landing page
  was tried and removed: it made the page feel like a theorem page rather than a front door.)
  The list of theorems has its own page.
- One verb everywhere: hypotheses are **removed**, never "dropped" or "taken away", so the landing
  page, the buttons and the hints all name the same action.
- The map fills the window and the interface stays out of its way, as on a good online map:
  a search bar (press `/`) with a list of matches, a rail of units I–VIII down the left edge that
  shows where you are and flies to a unit, zoom buttons, and a "?" that opens the legend.
  The panel only slides in once something is selected, and choosing a result flies the view to
  frame it with what it rests on and leads to. Zoomed out, the unit names grow and the cards fade,
  so you read regions first and results second. A one-line hint shows on the first visit only.

## Things a template would do, and what this site does instead (December 2026)

An audit against the habits of AI-generated sites, and the choice made for each:

- **Labels:** no small uppercase letter-spaced labels. Labels are italic, the way a textbook
  sets *Proof.*
- **Status chips:** no ✓ ✗ badges. The conclusion's underline, colour and strike-through say
  whether it holds; screen readers get the same in words.
- **"Online" dots:** a map card with a page shows one dot per hypothesis in its colour, as in the
  list of theorems, not a glowing green light.
- **Shadows and pills:** none. Floating things on the map have a 1px border like everything else.
- **Arrows:** only where a link takes you somewhere: the two landing boxes and "Next →".
- **Glass header:** the header is plain paper with a rule under it.
- **Motion:** only to explain a change (a curve drawing itself, a strike-through, the map flying
  to a result, edges flowing in their direction), never to decorate an entrance.
- **Copy:** interface text has no em dashes or symbols standing in for words.
- **Care where nobody asks:** share previews (title, description and a 1200×630 image), and a
  print layout that turns a theorem page into a handout.
