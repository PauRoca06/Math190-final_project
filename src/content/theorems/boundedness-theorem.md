---
title: Boundedness Theorem
short: A continuous function on a closed bounded interval cannot run off to infinity.
unit: continuity
order: 2
status: draft

statement: >-
  A function with [[continuous]] on an interval that [[closed]] and [[bounded]]
  [[conclusion]].
conclusion: cannot run off to infinity

formal: |
  Let $f : [a,b] \to \mathbb{R}$ be continuous at every point of $[a,b]$. Then $f$ is
  bounded on $[a,b]$: there is $M \in \mathbb{R}$ with $|f(x)| \le M$ for all $x \in [a,b]$.
source: Lecture 8 · Thm 34.3

hypotheses:
  - id: continuous
    label: no jumps or breaks
    meaning: >-
      **Continuous.** $f$ is continuous at every point of $[a,b]$.
  - id: closed
    label: includes its endpoints
    meaning: >-
      **Closed.** The interval $[a,b]$ contains both of its endpoints.
  - id: bounded
    label: has finite length
    meaning: >-
      **Bounded.** $a$ and $b$ are real numbers.

proof:
  idea: |
    Continuity only ever says something local: near each point the function is bounded,
    but every point gets its own bound, and there are infinitely many points.
    Heine–Borel cuts that down to finitely many bounds, and a finite list of numbers has
    a largest one.
  steps:
    - text: |
        By Lemma 34.1, each point $c$ of $[a,b]$ has an open interval $I_c$ around it on which
        $f$ is bounded, say by the number $M_c$.
      uses: [continuous]
    - text: |
        Every point lies inside its own interval, so the collection of all the $I_c$ covers
        $[a,b]$ — infinitely many patches, one per point.
    - text: |
        By Heine–Borel finitely many of them already suffice: there are points
        $c_1, \dots, c_n$ with $[a,b]$ contained in $I_{c_1} \cup \cdots \cup I_{c_n}$.
      uses: [closed, bounded]
    - text: |
        Take any $x$ in $[a,b]$. It lies in one of these finitely many intervals, say
        $I_{c_i}$, and there $|f(x)| \le M_{c_i}$. So every value is bounded by
        $M = \max\{M_{c_1}, \dots, M_{c_n}\}$.
      uses: [continuous, closed, bounded]
    - text: |
        That largest value exists precisely because the list is **finite** — this is the step
        that would fail if we were left with infinitely many bounds.
---

## Why it matters

Boundedness is the unglamorous half of the Extreme Value Theorem, and the half that does
the work: once you know the function is bounded, its supremum exists and EVT becomes a
short trick. It is also the cleanest example in the course of compactness turning a
local property into a global one.
