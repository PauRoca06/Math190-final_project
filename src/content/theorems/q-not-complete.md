---
title: ℚ is Not Complete
short: A bounded set of rationals can fail to have a least upper bound among the rationals.
unit: reals
order: 12
status: draft
source: Lecture 2 · Remark after Thm 7.8

statement: >-
  Let $S = \{r \in \mathbb{Q} : r < \sqrt2\}$, which is non-empty and bounded above. Among
  the numbers of [[rational]], [[conclusion]].
conclusion: none is a least upper bound for $S$

hypotheses:
  - id: rational
    label: $\mathbb{Q}$
    meaning: The candidate least upper bounds are required to be rational.

proof:
  steps:
    - text: |
        Here $\sqrt2$ exists by Thm 7.5 (every non-negative real has a non-negative $n$th root),
        and $1 < \sqrt2 < 2$. So $S$ is not empty, since $0 \in S$, and it is bounded above by
        $2$. So the
        only question is whether some rational number is its *least* upper bound.
    - text: |
        Suppose some rational $a$ were. By Thm 7.4 no rational number squares to $2$, so
        $a \ne \sqrt2$. That leaves two cases.
      uses: [rational]
    - text: |
        **If $a < \sqrt2$:** by the density of $\mathbb{Q}$ (Thm 7.8 — between any two
        different reals lies a rational) there is a rational $s$ with $a < s < \sqrt2$. Then
        $s$ belongs to $S$ and is bigger than $a$, so $a$ is not even an upper bound.
    - text: |
        **If $a > \sqrt2$:** again by density there is a rational $s$ with $\sqrt2 < s < a$.
        Every element of $S$ is below $\sqrt2$, hence below $s$, so $s$ is an upper bound for
        $S$ that is smaller than $a$. So $a$ is not the *least* upper bound.
    - text: |
        Either way the rational number $a$ fails, so $S$ has no least upper bound in
        $\mathbb{Q}$.
      uses: [rational]
---
