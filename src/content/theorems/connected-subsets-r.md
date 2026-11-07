---
title: Connected Subsets of ℝ
short: The connected subsets of the real line are exactly the points and intervals.
unit: compactness
order: 6
status: draft
source: Lecture 13 · Thm 45.4

statement: >-
  A non-empty set $X \subset$ [[real-line]] is connected if and only if [[conclusion]].
  In particular $\mathbb{R}$ itself is connected.
conclusion: $X$ is a single point or an interval

hypotheses:
  - id: real-line
    label: $\mathbb{R}$
    meaning: >-
      $X$ carries the relative metric from $\mathbb{R}$, where completeness makes suprema
      and infima available.

proof:
  steps:
    - text: |
        **A connected set is a point or an interval.** Let $a$ be the infimum of $X$ and $b$
        its supremum, allowing $-\infty$ and $\infty$. If $a = b$ then $X$ is the single
        point $\{a\}$.
      uses: [real-line]
    - text: |
        Otherwise $a < b$. Let $Y$ be the interval running from $a$ to $b$, including each
        endpoint exactly when $X$ does. Suppose $X$ is not all of $Y$, so there is a number
        $c$ strictly between $a$ and $b$ that is missing from $X$.
      uses: [real-line]
    - text: |
        Then the part of $X$ lying to the left of $c$ is both relatively open and relatively
        closed in $X$: because $c$ itself is absent, the two descriptions
        $X \cap (-\infty, c)$ and $X \cap (-\infty, c]$ describe the same set. Connectedness
        leaves only two possibilities — that part is empty, or it is all of $X$.
    - text: |
        If it is empty, every point of $X$ exceeds $c$, making the infimum at least $c$, which
        is bigger than $a$. If it is all of $X$, every point falls short of $c$, making the
        supremum at most $c$, which is smaller than $b$. Both contradict how $a$ and $b$ were
        chosen, so no such $c$ exists and $X$ is the interval $Y$.
      uses: [real-line]
    - text: |
        **A point or an interval is connected.** A single point is clear. So let $X$ be an
        interval and suppose it splits as $X = C_1 \cup C_2$ with both parts non-empty,
        disjoint and relatively closed — which by Thm 45.2 is one of the equivalent ways of
        saying $X$ is not connected.
    - text: |
        Pick a point $y_2$ in $C_2$, and let $y_1$ be the supremum of the points of $C_1$ lying
        below $y_2$. Because $C_1$ is relatively closed it contains this supremum, so $y_1$
        belongs to $C_1$, and $y_1 < y_2$.
      uses: [real-line]
    - text: |
        Since $X$ is an interval, everything strictly between $y_1$ and $y_2$ belongs to $X$,
        and by the choice of $y_1$ none of it belongs to $C_1$ — so all of it lies in $C_2$.
        But $C_2$ is relatively closed, so it must also contain the limit $y_1$. That puts
        $y_1$ in both parts, contradicting that they are disjoint.
      uses: [real-line]
---
