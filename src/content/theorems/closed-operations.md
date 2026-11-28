---
title: Operations on Closed Sets
short: Finite unions and arbitrary intersections of closed sets are closed.
unit: metric
order: 6
status: ready
source: Lecture 10 · Thm 38.4, Cor 38.7, Thm 38.8

statement: >-
  In a metric space $M$, the sets $M$, $\varnothing$ and every one-point set $\{x\}$ are
  closed, and the intersection of any collection of closed sets is closed. If
  $\{X_i\}_{i \in I}$ is a [[finite]] collection of closed sets, then [[conclusion]]; in
  particular every finite set is closed.
conclusion: $\bigcup_{i \in I} X_i$ is closed

hypotheses:
  - id: finite
    label: finite
    meaning: There are only finitely many sets in the union.
    counterexample:
      text: |
        Consider the metric space $M = \mathbb{R}$ and the infinite collection of closed sets $X_n =
        [\frac{1}{n}, 1]$, where $n \in \mathbb{N}$.
      why: |
        The union of these sets is equal to $(0, 1]$, which is not closed: $0$ is a limit point of
        $(0,1]$, since $\frac{1}{n} \in (0,1]$ and $\frac{1}{n} \to 0$, but $0 \notin (0,1]$.

proof:
  note: >-
    The lecture writes the finite collection as $X_1, \dots, X_N$. Here it is
    $\{X_i\}_{i \in I}$, so that taking away "finite" does not leave the indices
    asserting it anyway.
  steps:
    - text: |
        **$M$ is closed:** a limit point of $M$ is a point of $M$ by definition.
        **$\varnothing$ is closed:** there is no sequence in $\varnothing$, so it has no limit
        points to check. **$\{x\}$ is closed:** a sequence in $\{x\}$ is constantly $x$, so its
        limit is $x \in \{x\}$.
    - text: |
        **Finite unions.** The collection is finite, so write it as $X_1, \dots, X_N$. Let
        $a$ be a limit point of $X = X_1 \cup \cdots \cup X_N$, so some
        sequence $\{a_n\}$ in $X$ converges to $a$. There are only $N$ sets, so at least one of
        them, say $X_j$, contains $a_n$ for infinitely many $n$.
      uses: [finite]
    - text: |
        Those terms form a subsequence, which also converges to $a$ (subsequences inherit the
        limit). They all lie in $X_j$, which is closed, so $a \in X_j \subset X$. Hence $X$ is
        closed.
      uses: [finite]
    - text: |
        **Finite sets (Cor 38.7).** $\{x_1, \dots, x_N\} = \{x_1\} \cup \cdots \cup \{x_N\}$ is a
        finite union of closed one-point sets.
      uses: [finite]
    - text: |
        **Intersections (Thm 38.8).** Let $a$ be a limit point of $\bigcap X$, the intersection
        of a collection of closed sets, with $a_n \to a$ and every $a_n$ in the intersection.
        For each set $X$ in the collection, the whole sequence lies in $X$, and $X$ is closed,
        so $a \in X$. Hence $a$ lies in every one of them, that is, in $\bigcap X$.
---
