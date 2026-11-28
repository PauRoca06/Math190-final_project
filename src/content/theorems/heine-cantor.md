---
title: Heine–Cantor Theorem
short: A continuous function on a compact space is uniformly continuous.
unit: compactness
order: 9
status: draft
source: Lecture 13 · Thm 44.5

statement: >-
  Let $f : M_1 \to M_2$ be a [[continuous]] map between metric spaces $(M_1, d_1)$ and
  $(M_2, d_2)$, with $M_1$ [[compact]]. Then [[conclusion]].
conclusion: >-
  $f$ is uniformly continuous — for every $\varepsilon > 0$ there is a single $\delta > 0$
  with $d_2(f(x), f(y)) < \varepsilon$ whenever $d_1(x,y) < \delta$, for all
  $x, y \in M_1$

hypotheses:
  - id: continuous
    fixed: true
    label: continuous
    meaning: $f$ is continuous at every point of $M_1$.
  - id: compact
    label: compact
    meaning: Every open cover of $M_1$ has a finite subcover.

proof:
  steps:
    - text: |
        Fix $\varepsilon > 0$. Continuity at a point $x$ supplies a radius $\delta_x > 0$ such
        that every $y$ within $\delta_x$ of $x$ has its value within
        $\tfrac{\varepsilon}{2}$ of $f(x)$. The radius depends on $x$, which is the whole
        difficulty.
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
