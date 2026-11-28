---
title: Compact Sets are Closed and Bounded
short: In any metric space, a compact set is closed and bounded.
unit: compactness
order: 4
status: ready
source: Lecture 12 and Lecture 13 · Thm 43.7

statement: >-
  Let $C$ be a subset of a metric space $(M,d)$ such that every sequence in $C$ has a
  subsequence converging in $M$ [[compact]]. Then [[conclusion]].
conclusion: $C$ is closed in $M$ and bounded

hypotheses:
  - id: compact
    label: to a point of $C$
    meaning: >-
      Every open cover of $C$ has a finite subcover — equivalently (Thm 43.5), every sequence
      in $C$ has a subsequence converging to a point of $C$.
    counterexample:
      text: |
        Consider the metric space $M = \mathbb{R}$ equipped with the usual distance function and let
        $C = (0,1)$.
      why: |
        Every sequence in $C$ is bounded, so by the Bolzano–Weierstrass Theorem it has a subsequence
        converging in $\mathbb{R}$: $C$ satisfies what is left of the hypothesis. Now consider the
        sequence $a_n = \frac{1}{n+1}$. Clearly $a_n \in C$ for every $n$, but we have that $\lim_{n
        \to \infty} a_n = 0$ and $0 \notin C$. Therefore, $0$ is a limit point of $C$ that is not in
        $C$, so $C$ is not closed in $\mathbb{R}$, even though it is bounded.

proof:
  note: >-
    The lecture states the hypothesis as "$C$ is compact". By Thm 43.5 that is the same
    as asking every sequence in $C$ to have a subsequence converging to a point of $C$,
    which is how it is stated here, so that the place where the limit lands can be
    dropped on its own.
  steps:
    - text: |
        By Thm 43.5 (compact means sequentially compact), the hypothesis says that $C$ is
        compact: every open cover of $C$ has a finite subcover.
      uses: [compact]
    - text: |
        **Bounded.** Fix a point $x \in M$. Every point of $M$ is some finite distance from $x$,
        and $\mathbb{N}$ is not bounded above (Thm 6.11), so the balls $B_n(x)$, $n \in \mathbb{N}$,
        cover $M$ and in particular cover $C$.
    - text: |
        The sets $C \cap B_n(x)$ are open in $C$ by Thm 41.2 (a relatively open set is the trace
        of an open set of the whole space), and they cover $C$; by compactness finitely many of
        them do. They are nested, each inside the
        next, so $C$ lies inside the largest of them, $B_N(x)$. So $C$ is bounded.
      uses: [compact]
    - text: |
        **Closed.** Let $x$ be a limit point of $C$: there is a sequence $\{x_n\}$ in $C$ with
        $x_n \to x$. By hypothesis some subsequence converges to a point $c$ of $C$.
      uses: [compact]
    - text: |
        That subsequence also converges to $x$, because subsequences inherit the limit, and a
        sequence has only one limit. So $x = c \in C$. Hence $C$ contains all its limit points
        and is closed.
      uses: [compact]
---
