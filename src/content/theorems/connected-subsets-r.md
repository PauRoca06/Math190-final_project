---
title: Connected Subsets of ℝ
short: The connected subsets of the real line are exactly the points and intervals.
unit: compactness
order: 11
status: draft
source: Lecture 13 · Thm 45.4

statement: >-
  Let $F$ be [[real-line]], with its usual order and distance. A non-empty set $X \subset F$ is
  connected if and only if [[conclusion]]. In particular $F$ itself is connected.
conclusion: >-
  $X$ is a single point or an interval — that is, $X$ contains every point of $F$ lying
  between two points of $X$

hypotheses:
  - id: real-line
    label: $\mathbb{R}$
    meaning: >-
      $X$ carries the relative metric from $\mathbb{R}$, where completeness makes suprema
      and infima available.

proof:
  note: >-
    Two repairs to the lecture's proof. In the first direction it writes "$c \in X$,
    $c \notin Y$", which is backwards: the point needed is in $Y$ but missing from $X$ (step 2).
    In the second direction it takes the supremum of the points of $C_1$ below a point of
    $C_2$, a set that may be empty; step 6 chooses the points so that it is not.

    The statement names the set $F$, which is $\mathbb{R}$, and spells out what an
    interval is, so that both still make sense when $\mathbb{R}$ is taken away.
    Throughout the proof $F = \mathbb{R}$.
  steps:
    - text: |
        **A connected set is a point or an interval.** Let $a$ be the infimum of $X$ and $b$
        its supremum, allowing $-\infty$ and $\infty$. If $a = b$ then $X$ is the single
        point $\{a\}$.
      uses: [real-line]
    - text: |
        Otherwise $a < b$. Let $Y$ be the interval running from $a$ to $b$, including each
        endpoint exactly when $X$ does. Every point of $X$ lies between $a$ and $b$, so
        $X \subset Y$. Suppose $X$ is not all of $Y$: some point of $Y$ is missing from $X$. It
        cannot be $a$ or $b$, since $Y$ contains those only when $X$ does, so it is a number
        $c$ strictly between $a$ and $b$.
      uses: [real-line]
    - text: |
        Then the part of $X$ lying to the left of $c$ is both relatively open and relatively
        closed in $X$, by Thm 41.2 (relatively open and closed sets are traces of open and
        closed subsets of $\mathbb{R}$): because $c$ itself is absent, the two descriptions
        $X \cap (-\infty, c)$ and $X \cap (-\infty, c]$ describe the same set. Connectedness
        leaves only two possibilities — that part is empty, or it is all of $X$.
      uses: [real-line]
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
        Pick a point $p$ in $C_1$ and a point $q$ in $C_2$; exchanging the names of $C_1$ and
        $C_2$ if necessary, we may assume $p < q$. Let $y_2 = q$ and let $y_1$ be the supremum of
        the points of $C_1$ lying below $y_2$ — a set that contains $p$, so it is not empty, and is
        bounded above by $y_2$.
      uses: [real-line]
    - text: |
        Then $p \le y_1 \le y_2$, and $X$ is an interval containing $p$ and $y_2$, so $y_1 \in X$.
        As a limit of points of $C_1$ lying in $X$, and $C_1$ being relatively closed, $y_1$
        belongs to $C_1$. It is not $y_2$, which lies in $C_2$, so $y_1 < y_2$.
      uses: [real-line]
    - text: |
        Since $X$ is an interval, everything strictly between $y_1$ and $y_2$ belongs to $X$,
        and by the choice of $y_1$ none of it belongs to $C_1$ — so all of it lies in $C_2$.
        But $C_2$ is relatively closed, so it must also contain the limit $y_1$. That puts
        $y_1$ in both parts, contradicting that they are disjoint.
      uses: [real-line]
---
