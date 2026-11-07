---
title: Boundedness Theorem
short: A continuous function on a closed bounded interval is bounded.
unit: continuity
order: 2
status: draft

statement: >-
  If $f$ is [[continuous]] on the [[closed]] and [[bounded]] interval $[a,b]$, then
  [[conclusion]].
conclusion: $f$ is bounded on $[a,b]$

formal: |
  Let $f : [a,b] \to \mathbb{R}$ be continuous at every point of $[a,b]$. Then there is
  $M \in \mathbb{R}$ with $|f(x)| \le M$ for all $x \in [a,b]$.
source: Lecture 8 · Thm 34.3

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point $c \in [a,b]$.
  - id: closed
    label: closed
    meaning: $[a,b]$ contains its endpoints.
  - id: bounded
    label: bounded
    meaning: $a$ and $b$ are real numbers.

proof:
  idea: |
    Continuity is a local statement: near each point $f$ is bounded, but each point gets
    its own bound. Heine–Borel reduces infinitely many local bounds to finitely many,
    and a finite list of numbers has a maximum.
  steps:
    - text: |
        By Lemma 34.1, for each $c \in [a,b]$ there is an open interval $I_c$ containing $c$ on
        which $f$ is bounded, say by $M_c$.
      uses: [continuous]
    - text: |
        The collection $\{I_c : c \in [a,b]\}$ is a cover of $[a,b]$ by open intervals, since
        each $c$ lies in its own $I_c$.
    - text: |
        By Heine–Borel there are $c_1, \dots, c_n \in [a,b]$ with
        $[a,b] \subset \bigcup_{i=1}^n I_{c_i}$.
      uses: [closed, bounded]
    - text: |
        Every $x \in [a,b]$ lies in some $I_{c_i}$, so $|f(x)| \le M_{c_i}$. Hence
        $|f(x)| \le M = \max\{M_{c_1}, \dots, M_{c_n}\}$ for all $x \in [a,b]$.
      uses: [continuous, closed, bounded]
    - text: |
        The maximum exists precisely because the list is **finite** — this is the step that
        would fail with an infinite subcover.
---

## Why it matters

Boundedness is the unglamorous half of the Extreme Value Theorem, and the half that does
the real work: once you know $f$ is bounded, the supremum exists and EVT becomes a short
trick. It is also the cleanest example of compactness turning a local property into a
global one.
