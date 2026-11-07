---
title: Boundedness Theorem
short: A continuous function on a closed bounded interval is bounded.
unit: continuity
order: 9
status: draft
source: Lecture 8 · Thm 34.3

statement: >-
  Let $f : [a,b] \to \mathbb{R}$ be [[continuous]] on the [[closed]], [[bounded]]
  interval $[a,b]$. Then [[conclusion]].
conclusion: >-
  $f$ is bounded on $[a,b]$ — there is $M \in \mathbb{R}$ with $|f(x)| \le M$ for every
  $x \in [a,b]$

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point $c$ of $[a,b]$.
  - id: closed
    label: closed
    meaning: The interval $[a,b]$ contains both of its endpoints.
  - id: bounded
    label: bounded
    meaning: $a$ and $b$ are real numbers, so the interval has finite length.

proof:
  steps:
    - text: |
        By Lemma 34.1 — a function continuous at a point is bounded on some open interval
        around it — each point $c$ of $[a,b]$ has an interval $I_c$ around it on which $f$ is
        bounded, say by the number $M_c$.
      uses: [continuous]
    - text: |
        Every point lies inside its own interval, so the collection of all the $I_c$ covers
        $[a,b]$ — infinitely many intervals, one for each point.
    - text: |
        By the Heine–Borel Theorem — any cover of a closed bounded interval by open intervals
        has a finite subcover — finitely many already suffice: there are points
        $c_1, \dots, c_n$ with $[a,b]$ contained in $I_{c_1} \cup \cdots \cup I_{c_n}$.
      uses: [closed, bounded]
    - text: |
        Take any $x$ in $[a,b]$. It lies in one of these finitely many intervals, say
        $I_{c_i}$, and there $|f(x)| \le M_{c_i}$. So every value is bounded by
        $M = \max\{M_{c_1}, \dots, M_{c_n}\}$.
      uses: [continuous, closed, bounded]
    - text: |
        That maximum exists precisely because the list is **finite** — this is the step that
        would fail if we were left with infinitely many bounds.
---
