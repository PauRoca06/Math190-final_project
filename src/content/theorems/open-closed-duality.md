---
title: Open Sets and Closed Complements
short: A set is open exactly when everything outside it forms a closed set.
unit: metric
order: 8
status: draft
source: Lecture 11 · Thm 39.5

statement: >-
  Let $X$ be a subset of a metric space $M$. Then [[conclusion]].
conclusion: $X$ is open if and only if its complement $X' = M \setminus X$ is closed

hypotheses: []

proof:
  steps:
    - text: |
        **If $X$ is open, $X'$ is closed.** Suppose not: some limit point $a$ of $X'$ is missing
        from $X'$. So there is a sequence $\{a_n\}$ in $X'$ with $a_n \to a$, and $a \in X$.
    - text: |
        Because $X$ is open, some ball $B_\varepsilon(a)$ lies inside $X$. Because $a_n \to a$,
        from some index on $d(a_n, a) < \varepsilon$, so those $a_n$ lie in $B_\varepsilon(a)$
        and hence in $X$.
    - text: |
        But every $a_n$ lies in $X'$ — no point is in both $X$ and its complement. That is a
        contradiction, so $X'$ is closed.
    - text: |
        **If $X'$ is closed, $X$ is open.** Suppose not: some $a \in X$ has no ball inside $X$.
        Then for every $\varepsilon > 0$ the ball $B_\varepsilon(a)$ contains a point outside $X$.
    - text: |
        Taking $\varepsilon = \tfrac1n$ for each $n$ gives points $a_n \in X'$ with
        $d(a_n, a) < \tfrac1n$. So $\{a_n\}$ is a sequence in $X'$ converging to $a$.
    - text: |
        Since $X'$ is closed, its limit $a$ lies in $X'$. But $a \in X$ — a contradiction. So
        $X$ is open.
---
