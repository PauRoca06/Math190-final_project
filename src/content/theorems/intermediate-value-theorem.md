---
title: Intermediate Value Theorem
short: A continuous function on an interval takes every value between two of its values.
unit: compactness
order: 13
status: draft
source: Lecture 14 · Thm 45.6

statement: >-
  Let $D$ be [[interval]], let $f : D \to \mathbb{R}$ be [[continuous]], and let $a < b$ be
  points of $D$ with $f(a) < f(b)$. Then for every $y$ with $f(a) < y < f(b)$, [[conclusion]].
conclusion: there is $x \in D$ with $a \le x \le b$ and $f(x) = y$

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $[a,b]$.
  - id: interval
    label: an interval
    meaning: >-
      The domain is a whole interval, with no gaps — so, by Thm 45.4, it is connected.

proof:
  note: >-
    The lecture's last sentence says $y$ "belongs to $(f(a), f(b))$", which is how $y$ was
    chosen. What is needed, and what is shown in step 3, is that $y$ belongs to $f([a,b])$.

    The lecture takes the domain to be $[a,b]$. Here it is an interval $D$ containing
    $a$ and $b$, so that taking away "an interval" does not leave the brackets asserting
    it anyway; the proof works on $[a,b] \subset D$.
  steps:
    - text: |
        $D$ is an interval containing $a$ and $b$, so it contains every number between them:
        $[a,b] \subset D$. By Thm 45.4 (the connected subsets of $\mathbb{R}$ are exactly the
        points and the intervals), $[a,b]$ is connected.
      uses: [interval]
    - text: |
        $f$ is continuous on $D$, so in particular on $[a,b]$. By Thm 45.5 (a continuous image
        of a connected space is connected), the set of values $f([a,b])$ is connected. It is a subset of $\mathbb{R}$, so by Thm 45.4 again it is a
        point or an interval.
      uses: [continuous]
    - text: |
        It contains the two different numbers $f(a)$ and $f(b)$, so it is not a single point:
        it is an interval. An interval contains every number between any two of its points,
        so it contains $y$. That is, $y = f(x)$ for some $x \in [a,b]$.
---
