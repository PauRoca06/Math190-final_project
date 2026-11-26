---
title: Intermediate Value Theorem
short: A continuous function on an interval takes every value between two of its values.
unit: compactness
order: 13
status: draft
source: Lecture 14 · Thm 45.6

statement: >-
  Let $f : [a,b] \to \mathbb{R}$ be [[continuous]] on the [[interval]] $[a,b]$, with
  $f(a) < f(b)$. Then for every $y$ with $f(a) < y < f(b)$, [[conclusion]].
conclusion: there is $x \in [a,b]$ with $f(x) = y$

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $[a,b]$.
  - id: interval
    fixed: true
    label: interval
    meaning: >-
      The domain is a whole interval, with no gaps — so, by Thm 45.4, it is connected.

proof:
  note: >-
    The lecture's last sentence says $y$ "belongs to $(f(a), f(b))$", which is how $y$ was
    chosen. What is needed, and what is shown in step 3, is that $y$ belongs to $f([a,b])$.
  steps:
    - text: |
        By Thm 45.4 (the connected subsets of $\mathbb{R}$ are exactly the points and the
        intervals), the interval $[a,b]$ is connected.
      uses: [interval]
    - text: |
        By Thm 45.5 (a continuous image of a connected space is connected), the set of values
        $f([a,b])$ is connected. It is a subset of $\mathbb{R}$, so by Thm 45.4 again it is a
        point or an interval.
      uses: [continuous]
    - text: |
        It contains the two different numbers $f(a)$ and $f(b)$, so it is not a single point:
        it is an interval. An interval contains every number between any two of its points,
        so it contains $y$. That is, $y = f(x)$ for some $x \in [a,b]$.
---
