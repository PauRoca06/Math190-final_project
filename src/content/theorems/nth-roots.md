---
title: Existence of nth Roots
short: Every non-negative real number has a non-negative nth root.
unit: reals
order: 10
status: draft
source: Lecture 2 and Lecture 4 · Thm 7.5

statement: >-
  Let $n \in \mathbb{N}$ and let $a$ be a [[non-negative]] element of [[real]]. Then
  [[conclusion]].
conclusion: there is a non-negative $b \in \mathbb{R}$ with $b^n = a$

hypotheses:
  - id: non-negative
    label: non-negative
    meaning: $a \ge 0$.
  - id: real
    label: $\mathbb{R}$
    meaning: $a$ and the root we look for live in $\mathbb{R}$, where the Completeness Axiom holds.

proof:
  note: >-
    The lecture gives only the first idea — take $b$ to be a supremum (step 3). The
    remaining steps, which show that $b^n$ can be neither smaller nor larger than $a$,
    are supplied here. Lecture 2 states the case $n = 2$, $a = 2$.
  steps:
    - text: |
        Let $S = \{x \in \mathbb{R} : x \ge 0 \text{ and } x^n \le a\}$. It is not empty, since
        $0^n = 0 \le a$.
      uses: [non-negative]
    - text: |
        $S$ is bounded above by $\max\{1, a\}$: if $x > \max\{1, a\}$ then $x > 1$, so
        $x^n \ge x$ (by induction on $n$, multiplying by $x > 1$ each time), hence $x^n > a$ and
        $x$ is not in $S$.
    - text: |
        By the Completeness Axiom — every non-empty set of reals that is bounded above has a
        least upper bound — $S$ has one. Call it $b$; it is
        non-negative because $0 \in S$. It remains to show $b^n = a$.
      uses: [real]
    - text: |
        A useful estimate: for numbers $0 \le s < t$,
        $t^n - s^n = (t - s)\left(t^{n-1} + t^{n-2}s + \cdots + s^{n-1}\right) \le (t - s)\, n\, t^{n-1}$,
        because each of the $n$ terms in the bracket is at most $t^{n-1}$.
    - text: |
        **$b^n$ is not smaller than $a$.** Suppose $b^n < a$. Choose $h$ with $0 < h < 1$ small
        enough that $h\, n\, (b+1)^{n-1} < a - b^n$. By the estimate with $s = b$, $t = b + h$,
        we get $(b + h)^n - b^n < a - b^n$, so $(b + h)^n < a$. Then $b + h$ lies in $S$ and is
        bigger than its supremum $b$ — impossible.
      uses: [real]
    - text: |
        **$b^n$ is not larger than $a$.** Suppose $b^n > a$; then $b > 0$, because $a \ge 0$.
        Choose $h$ with $0 < h < b$ small enough that $h\, n\, b^{n-1} < b^n - a$. By the
        estimate with $s = b - h$, $t = b$, we get $b^n - (b - h)^n < b^n - a$, so
        $(b - h)^n > a$.
      uses: [non-negative, real]
    - text: |
        Every $x \in S$ then satisfies $x^n \le a < (b - h)^n$, and since $x \ge 0$ this forces
        $x < b - h$ (raising non-negative numbers to the $n$th power preserves order). So
        $b - h$ is an upper bound for $S$ smaller than $b$, contradicting that $b$ is the
        *least* upper bound. Hence $b^n = a$.
      uses: [real]
---
