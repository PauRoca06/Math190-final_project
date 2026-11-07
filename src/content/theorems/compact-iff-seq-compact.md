---
title: Compact ⟺ Sequentially Compact
short: In a metric space, finite subcovers and convergent subsequences say the same thing.
unit: compactness
order: 1
status: draft

statement: >-
  In a space where [[metric]], two very different-looking notions of smallness turn out
  to be the same: [[conclusion]].
conclusion: every cover has a finite subcover exactly when every sequence has a subsequence settling inside the space

formal: |
  For a metric space $(M,d)$ the following are equivalent.

  (i) $M$ is compact: every open cover of $M$ has a finite subcover.

  (ii) $M$ is sequentially compact: every sequence in $M$ has a subsequence converging to
  a point of $M$.
source: Lecture 12 · Thm 43.5

hypotheses:
  - id: metric
    label: distance makes sense
    meaning: >-
      **Metric space.** The space carries a distance function $d$, so we have balls $B_\varepsilon(x)$ to work with and sequences detect everything about closure.

proof:
  idea: |
    Going forwards: if some sequence never settles anywhere, then every point can be
    surrounded by a ball holding only finitely many of its terms — and finitely many such
    balls cannot between them hold the whole infinite sequence. Going backwards:
    sequential compactness supplies both a finite set of small balls covering the space
    and a single radius small enough to fit inside some member of any given cover.
  steps:
    - text: |
        **Compact implies sequentially compact.** Suppose $M$ is compact but some sequence
        $\{x_n\}$ has no convergent subsequence at all.
      uses: [metric]
    - text: |
        *First claim: around every point there is a ball containing only finitely many terms
        of the sequence.* If some point $y$ failed this, then every ball $B_{1/k}(y)$ would
        contain terms for infinitely many indices, and choosing indices $n_1 < n_2 < \cdots$
        with $x_{n_k}$ in $B_{1/k}(y)$ would build a subsequence converging to $y$ — which we
        assumed was impossible.
      uses: [metric]
    - text: |
        For each point $y$ let $\varepsilon_y$ be a radius as in the first claim. These balls
        cover $M$, so by compactness finitely many of them do:
        $M = B_{\varepsilon_{y_1}}(y_1) \cup \cdots \cup B_{\varepsilon_{y_n}}(y_n)$.
    - text: |
        But every term of the sequence lies in $M$, so the full set of indices $\mathbb{N}$
        would be a union of $n$ finite sets. That is impossible, so the sequence must have
        had a convergent subsequence after all.
    - text: |
        **Sequentially compact implies compact.** Call the space *totally bounded* if, for
        every $\varepsilon > 0$, it can be covered by finitely many balls of radius
        $\varepsilon$.
    - text: |
        *Second claim: a sequentially compact space is totally bounded.* Fix $\varepsilon > 0$
        and pick any point $x_1$. If the ball around it is not already everything, pick $x_2$
        outside it; if those two balls are not everything, pick $x_3$ outside both; and so
        on. If this never stopped we would have a sequence whose points are all at distance
        at least $\varepsilon$ from one another, and such a sequence has no convergent
        subsequence.
      uses: [metric]
    - text: |
        *Third claim (a Lebesgue number): given an open cover, there is one radius
        $\varepsilon > 0$ that works everywhere* — meaning every ball $B_\varepsilon(x)$ fits
        inside some single member of the cover. If no radius worked, then for each $n$ there
        would be a point $x_n$ whose ball of radius $\tfrac1n$ fits inside no member. Pass to
        a subsequence converging to some point $x$, and take a member $U$ of the cover
        containing $x$, with $B_\delta(x)$ inside $U$. For large $k$ the small ball around
        $x_{n_k}$ sits inside $B_\delta(x)$, hence inside $U$ — a contradiction.
      uses: [metric]
    - text: |
        Now take $\varepsilon$ from the third claim. By the second claim the space is covered
        by finitely many balls $B_\varepsilon(x_1), \dots, B_\varepsilon(x_n)$, and each of
        these fits inside some member $U_i$ of the cover. Those $U_1, \dots, U_n$ form a
        finite subcover.
      uses: [metric]
---

## Why it matters

Compactness is *defined* with open covers, but it is almost always *used* through
sequences. This theorem is what licenses the switch, and it is special to metric spaces:
in general topological spaces the two notions come apart, so the hypothesis here is not
decoration.
