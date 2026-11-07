---
title: Heine–Borel Theorem
short: Any cover of a closed bounded interval by open intervals has a finite subcover.
unit: continuity
order: 1
status: draft

statement: >-
  Suppose you cover an interval that [[closed]] and [[bounded]] with patches that are
  [[open]] — however many patches, even infinitely many. Then [[conclusion]].
conclusion: finitely many of those patches already do the whole job

formal: |
  Let $\mathcal{I}$ be a collection of open intervals with
  $[a,b] \subset \bigcup_{I \in \mathcal{I}} I$. Then there are finitely many
  $I_1, \dots, I_n \in \mathcal{I}$ with $[a,b] \subset \bigcup_{i=1}^{n} I_i$.
source: Lecture 8 · Thm 34.2

hypotheses:
  - id: open
    label: open
    meaning: >-
      **Open.** Every patch is an open interval $(s,t)$, so a point inside one always has room to spare on both sides.
  - id: closed
    label: includes its endpoints
    meaning: >-
      **Closed.** The interval $[a,b]$ contains both of its endpoints.
  - id: bounded
    label: has finite length
    meaning: >-
      **Bounded.** $a$ and $b$ are real numbers.

proof:
  idea: |
    Walk from $a$ towards $b$, keeping track of how far you can get using only finitely
    many patches. Completeness says that walk has a furthest point. Openness says you
    could always step a little past any point you reach — so the furthest point has to
    be $b$ itself.
  steps:
    - text: |
        Let $X$ be the set of points $x$ in $(a,b]$ for which the piece $[a,x]$ can be covered
        by finitely many of the given patches. The whole proof is to show that $b$ belongs
        to $X$.
    - text: |
        **$X$ is not empty.** Some patch $I_0 = (s_0, t_0)$ contains $a$. Any point $x_0$ with
        $a < x_0 < t_0$ then has all of $[a, x_0]$ inside that one patch, so $x_0$ belongs
        to $X$.
      uses: [open]
    - text: |
        **$X$ has a furthest point, and it belongs to $X$.** The set $X$ is not empty and is
        bounded above by $b$, so by the Completeness Axiom it has a least upper bound $c$,
        and $c$ lies in $(a,b]$.
      uses: [bounded]
    - text: |
        Choose a patch $I = (s_1, t_1)$ containing $c$. Since $s_1 < c$, the number $s_1$ is too
        small to be an upper bound for $X$, so there is a point $x$ in $X$ with
        $s_1 \le x \le c$. Finitely many patches cover $[a,x]$, and throwing in $I$ covers
        everything from $x$ up to $c$ as well. So $[a,c]$ is covered by finitely many patches,
        which means $c$ belongs to $X$.
      uses: [open]
    - text: |
        **That furthest point is $b$.** Suppose instead that $c < b$. Choose $d$ with
        $c < d < b$ and also $d < t_1$. Then $[a,d]$ splits into $[a,c]$ together with
        $[c,d]$, and the same finite collection of patches plus $I$ covers both pieces. So
        $d$ belongs to $X$ even though $d > c$ — contradicting that $c$ was the least upper
        bound.
      uses: [open, closed]
    - text: |
        Therefore $c = b$, and $b$ belongs to $X$: finitely many patches cover all of $[a,b]$.
      uses: [closed, bounded]
---

## Why it matters

This is the first theorem in the course where something true at *every point* ("each
$x$ sits inside some patch") is upgraded into a statement about *finitely many* objects.
That upgrade is the entire content of compactness, and Lecture 12 turns this theorem
into the definition: $[a,b]$ is compact (Thm 42.3).
