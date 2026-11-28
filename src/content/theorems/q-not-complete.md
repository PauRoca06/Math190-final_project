---
title: ℚ is Not Complete
short: A bounded set of rationals can fail to have a least upper bound among the rationals.
unit: reals
order: 12
status: ready
source: Lecture 2 · Remark after Thm 7.8

statement: >-
  Let $S = \{r \in \mathbb{Q} : r < \sqrt2\}$, which is non-empty and bounded above. Among
  the elements of [[rational]], [[conclusion]].
conclusion: none is a least upper bound for $S$

hypotheses:
  - id: rational
    label: $\mathbb{Q}$
    meaning: The candidate least upper bounds are required to be rational.
    counterexample:
      text: |
        Suppose any real number may be a candidate. Then we can take $\sqrt2$, which is the least
        upper bound, so the conclusion is false.
      why: |
        It is an upper bound, since every element of $S$ is smaller than $\sqrt2$. It is the *least*
        one, because for every $\varepsilon > 0$ the density of $\mathbb{Q}$ (Thm 7.8 — between any
        two different reals lies a rational) gives a rational $r$ with $\sqrt2 - \varepsilon < r <
        \sqrt2$, and that $r$ lies in $S$. So no number below $\sqrt2$ is an upper bound.

proof:
  idea: |
    Since $\sqrt2$ is irrational, a rational candidate $a$ lies strictly on one side of it,
    and the density of $\mathbb{Q}$ in $\mathbb{R}$ puts another rational between $a$ and
    $\sqrt2$. Below $\sqrt2$ that rational is an element of $S$ bigger than $a$, so $a$ is
    not even an upper bound; above $\sqrt2$ it is an upper bound smaller than $a$. Either way
    $a$ is not the least upper bound.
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

<!-- Kept from the old "Why it matters" section, which the site no longer
shows. Nothing below renders.

Most of real analysis rests on completeness and on the idea of a least upper bound. This
result is why $\mathbb{R}$ has to be built as a complete ordered field in the first place:
the rationals have the holes, and $\sqrt2$ sits in one of them.
-->
