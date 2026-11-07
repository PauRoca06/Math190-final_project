---
title: Connected Subsets of ℝ
short: A set of real numbers is all in one piece exactly when it is a point or an interval.
unit: compactness
order: 6
status: draft

statement: >-
  A set of [[real-line]] numbers is all in one piece — it cannot be split into two
  separated halves — exactly when [[conclusion]].
conclusion: it is a single point or an interval

formal: |
  A non-empty set $X \subset \mathbb{R}$ is connected if and only if $X$ is a single point
  or an interval. In particular $\mathbb{R}$ itself is connected.
source: Lecture 13 · Thm 45.4

hypotheses:
  - id: real-line
    label: real
    meaning: >-
      **In $\mathbb{R}$.** $X$ sits inside $\mathbb{R}$ with its usual distance, where completeness makes suprema and infima available.

proof:
  idea: |
    A set with a gap in it falls apart at that gap. The other way round, splitting an
    interval in two would create a boundary point with nowhere to live: it would have to
    belong to both halves at once.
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
        closed in $X$, since $c$ itself is absent and so the two descriptions
        $X \cap (-\infty, c)$ and $X \cap (-\infty, c]$ agree. Connectedness leaves only two
        possibilities: that part is empty, or it is all of $X$.
    - text: |
        If it is empty, every point of $X$ exceeds $c$, making the infimum at least $c$, which
        is bigger than $a$. If it is all of $X$, every point falls short of $c$, making the
        supremum at most $c$, which is smaller than $b$. Both contradict how $a$ and $b$ were
        chosen, so no such $c$ exists and $X$ is the interval $Y$.
      uses: [real-line]
    - text: |
        **A point or an interval is connected.** A single point is clear. So let $X$ be an
        interval, and suppose it splits as $X = C_1 \cup C_2$ with both parts non-empty,
        disjoint, and relatively closed.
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

## Why it matters

This is what makes connectedness useful rather than merely abstract. Combined with "the
continuous image of a connected set is connected", it delivers the Intermediate Value
Theorem in a single line. It is also the second place in the course where "interval"
turns out to be shorthand for a topological property.
