---
title: Continuous Image of a Connected Space
short: A continuous map cannot tear a connected space apart.
unit: compactness
order: 12
status: draft
source: Lecture 14 · Thm 45.5

statement: >-
  Let $f : M_1 \to M_2$ be a [[continuous]] map between metric spaces, and let $M_1$ be
  [[connected]]. Then [[conclusion]].
conclusion: $f(M_1)$ is connected

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $M_1$.
  - id: connected
    label: connected
    meaning: >-
      The only subsets of $M_1$ that are both open and closed are $M_1$ and $\varnothing$.

proof:
  note: >-
    The notes head this result "Thm 34.5"; it is Thm 45.5, the number the proof of the
    Intermediate Value Theorem cites.
  steps:
    - text: |
        Suppose $f(M_1)$ is not connected. By Thm 45.2 (a space is disconnected exactly when it
        is the union of two non-empty disjoint open sets), there are non-empty sets $U$ and $V$,
        open relative to $f(M_1)$, with $f(M_1) = U \cup V$ and $U \cap V = \varnothing$.
    - text: |
        By Thm 41.2 (a relatively open set is the trace of an open set of the larger space),
        $U = U_2 \cap f(M_1)$ for some open set $U_2$ of $M_2$. Every point that $f$ maps
        into $U_2$ lands in $f(M_1)$ anyway, so $f^{-1}(U) = f^{-1}(U_2)$. The same goes for
        $V$ and an open set $V_2$.
    - text: |
        By Thm 40.5 (a map is continuous exactly when the preimage of every open set is open),
        $f^{-1}(U_2)$ and $f^{-1}(V_2)$ are open in $M_1$, so $f^{-1}(U)$ and $f^{-1}(V)$ are
        open.
      uses: [continuous]
    - text: |
        Every point of $M_1$ is mapped into $U$ or into $V$ and not into both, so
        $f^{-1}(U) \cup f^{-1}(V) = M_1$ and $f^{-1}(U) \cap f^{-1}(V) = \varnothing$. Since
        $U$ and $V$ are non-empty subsets of $f(M_1)$, both preimages are non-empty.
    - text: |
        So $M_1$ is the union of two non-empty disjoint open sets, which by Thm 45.2 means
        $M_1$ is not connected. This contradiction shows $f(M_1)$ is connected.
      uses: [connected]
---
