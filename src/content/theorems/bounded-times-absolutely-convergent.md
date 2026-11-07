---
title: Bounded × Absolutely Convergent
short: Multiplying an absolutely convergent series by a bounded sequence keeps it absolutely convergent.
unit: series
order: 10
status: draft
source: Lecture 6 · Thm 26.4

statement: >-
  If $\{b_n\}$ is [[bounded]] and $\sum a_n$ [[absolute]], then [[conclusion]].
conclusion: $\sum a_n b_n$ converges absolutely

hypotheses:
  - id: bounded
    label: bounded
    meaning: There is $M > 0$ with $|b_n| \le M$ for every $n$.
  - id: absolute
    label: converges absolutely
    meaning: $\sum |a_n|$ converges.

proof:
  steps:
    - text: |
        Choose $M > 0$ with $|b_n| \le M$ for every $n$. Then
        $|a_n b_n| = |a_n|\,|b_n| \le M\,|a_n|$.
      uses: [bounded]
    - text: |
        Since $\sum |a_n|$ converges, so does $\sum M|a_n|$, by Thm 23.1 (a convergent series
        can be multiplied term by term by a constant).
      uses: [absolute]
    - text: |
        By the Comparison Test (Thm 26.3 — a series dominated term by term by an absolutely
        convergent one converges absolutely), $\sum a_n b_n$ converges absolutely.
      uses: [bounded, absolute]
---
