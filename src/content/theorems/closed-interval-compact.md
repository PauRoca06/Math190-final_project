---
title: Closed Intervals are Compact
short: Every open cover of a closed bounded interval has a finite subcover.
unit: compactness
order: 1
status: draft
source: Lecture 12 · Thm 42.3

statement: >-
  Every interval $I \subset \mathbb{R}$ that is [[closed]] and [[bounded]], with the relative
  metric from $\mathbb{R}$, [[conclusion]].
conclusion: is a compact metric space

hypotheses:
  - id: closed
    label: closed
    meaning: The interval contains both of its endpoints.
  - id: bounded
    label: bounded
    meaning: $a$ and $b$ are real numbers, so the interval has finite length.

proof:
  steps:
    - text: |
        A closed, bounded interval is $I = [a,b]$ for real numbers $a \le b$. Let $\mathcal{U}$ be
        an open cover of $[a,b]$ — open, that is, in the relative metric. For
        each $x \in [a,b]$ choose a member $U_x$ of $\mathcal{U}$ that contains $x$.
    - text: |
        By Thm 41.2 — a relatively open set is the trace of an open set of the whole space —
        $U_x = [a,b] \cap \tilde U_x$ for some $\tilde U_x$ open in $\mathbb{R}$. So there is
        $\delta_x > 0$ with $(x - \delta_x, x + \delta_x) \subset \tilde U_x$.
    - text: |
        The open intervals $(x - \delta_x, x + \delta_x)$, one for each $x \in [a,b]$, cover
        $[a,b]$. By the Heine–Borel Theorem (Thm 34.2 — any cover of a closed bounded interval
        by open intervals has a finite subcover), finitely many of them do:
        $[a,b] \subset \bigcup_{i=1}^n (x_i - \delta_{x_i}, x_i + \delta_{x_i}) \subset \bigcup_{i=1}^n \tilde U_{x_i}$.
      uses: [closed, bounded]
    - text: |
        Intersecting with $[a,b]$ gives
        $[a,b] \subset \bigcup_{i=1}^n \big([a,b] \cap \tilde U_{x_i}\big) = \bigcup_{i=1}^n U_{x_i}$.
        So the members $U_{x_1}, \dots, U_{x_n}$ form a finite subcover.
---
