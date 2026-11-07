---
title: Heine–Cantor Theorem
short: On a compact space, continuity automatically happens at one rate everywhere.
unit: compactness
order: 5
status: draft

statement: >-
  On a [[compact]] space, a function with [[continuous]] is [[conclusion]].
conclusion: automatically continuous at the same rate everywhere at once

formal: |
  Let $(M_1, d_1)$ and $(M_2, d_2)$ be metric spaces with $M_1$ compact, and let
  $f : M_1 \to M_2$ be continuous. Then $f$ is uniformly continuous: for every
  $\varepsilon > 0$ there is a single $\delta > 0$ such that $d_1(x,y) < \delta$ implies
  $d_2(f(x), f(y)) < \varepsilon$ for all $x, y \in M_1$.
source: Lecture 13 · Thm 44.5

hypotheses:
  - id: compact
    label: compact
    meaning: >-
      **Compact.** Every open cover of $M_1$ has a finite subcover.
  - id: continuous
    label: no jumps or breaks
    meaning: >-
      **Continuous.** $f$ is continuous at every point of $M_1$.

proof:
  idea: |
    Continuity hands every point its own $\delta$, and there is no reason the smallest of
    infinitely many of them should be bigger than zero. Compactness cuts the list down to
    finitely many, and a finite set of positive numbers does have a positive minimum.
  steps:
    - text: |
        Fix $\varepsilon > 0$. Continuity at a point $x$ supplies a radius $\delta_x > 0$ such
        that every $y$ within $\delta_x$ of $x$ has its value within
        $\tfrac{\varepsilon}{2}$ of $f(x)$.
      uses: [continuous]
    - text: |
        Each point lies in the ball of **half** that radius around itself, so the balls
        $B_{\delta_x/2}(x)$ cover the whole space.
    - text: |
        By compactness finitely many of them already cover it: there are points
        $x_1, \dots, x_n$ with
        $M_1 = B_{\delta_{x_1}/2}(x_1) \cup \cdots \cup B_{\delta_{x_n}/2}(x_n)$.
      uses: [compact]
    - text: |
        Now set $\delta$ to be half the smallest of $\delta_{x_1}, \dots, \delta_{x_n}$, which
        is a positive number. This is the step that needs finiteness: infinitely many
        positive radii can shrink towards zero and leave nothing to choose.
      uses: [compact]
    - text: |
        Suppose two points $y$ and $z$ are within $\delta$ of each other. The point $y$ lies
        in one of the small balls, say the one around $x_i$. Then $z$ is within
        $\delta + \tfrac{\delta_{x_i}}{2} \le \delta_{x_i}$ of $x_i$, so both $y$ and $z$ are
        within $\delta_{x_i}$ of the same point $x_i$.
      uses: [compact]
    - text: |
        By the choice of $\delta_{x_i}$, the values $f(y)$ and $f(z)$ are each within
        $\tfrac{\varepsilon}{2}$ of $f(x_i)$, and so within $\varepsilon$ of each other. The
        same $\delta$ worked for every pair of points, which is what uniform continuity means.
      uses: [continuous]
---

## Why it matters

Uniform continuity is what lets you control a function everywhere with a single
$\delta$ — in later work, to show continuous functions are Riemann integrable, and to
swap limits with integrals. Heine–Cantor says compactness buys you that upgrade for free.
