---
title: Operations on Open Sets
short: Finite intersections and arbitrary unions of open sets are open.
unit: metric
order: 9
status: draft
source: Lecture 11 · Thm 39.3 and Thm 39.6

statement: >-
  In a metric space $M$, the sets $M$ and $\varnothing$ are open, and the union of any
  collection of open sets is open. If $\{U_i\}_{i \in I}$ is a [[finite]] collection of open
  sets, then [[conclusion]].
conclusion: >-
  $\bigcap_{i \in I} U_i$ is open

hypotheses:
  - id: finite
    label: finite
    meaning: There are only finitely many sets in the intersection.

proof:
  steps:
    - text: |
        **$M$ and $\varnothing$ (Thm 39.3).** For $x \in M$, every ball $B_\varepsilon(x)$ is a
        subset of $M$ by definition, so $M$ is open. The empty set has no points to check, so
        it is open too.
    - text: |
        **Finite intersections.** By De Morgan's laws (Thm 1.6, extended from two sets to $n$ by
        the same argument), the complement of $U_1 \cap \cdots \cap U_n$ is
        $U_1' \cup \cdots \cup U_n'$.
    - text: |
        Each $U_i'$ is closed by Thm 39.5 (a set is open exactly when its complement is closed),
        and a finite union of closed sets is closed by Thm 38.4. So the complement of the
        intersection is closed, and by Thm 39.5 again the intersection is open.
      uses: [finite]
    - text: |
        **Arbitrary unions.** De Morgan's laws hold for any collection of sets, by the same
        argument: the complement of $\bigcup U$ is $\bigcap U'$. Each $U'$ is closed, and any
        intersection of closed sets is closed (Thm 38.8). So $\bigcup U$ is open.
---
