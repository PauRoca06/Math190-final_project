---
title: Algebra of Continuous Real Functions
short: Combining continuous real-valued functions on a metric space gives continuous functions.
unit: metric
order: 12
status: draft
source: Lecture 11 · Thm 40.4

statement: >-
  If $f, g : (M,d) \to \mathbb{R}$ are [[continuous]], then [[conclusion]]. If moreover
  $g$ is never $0$, then $f/g$ is continuous.
conclusion: $|f|$, $f + g$, $f \cdot g$ and $af$ for every $a \in \mathbb{R}$ are continuous

hypotheses:
  - id: continuous
    label: continuous
    meaning: Both $f$ and $g$ are continuous at every point of $M$.

proof:
  note: >-
    Thm 40.4 is stated in lecture without proof; the argument below is the standard one.
    The lecture's list is $|f|$, $f \cdot g$, $af$ and $f/g$; the sum $f + g$ is added here,
    since the same proof covers it.
  steps:
    - text: |
        Fix $x \in M$ and take any sequence $x_n \to x$. By Thm 40.2 — continuity at $x$ means
        sending sequences converging to $x$ to sequences converging to the value at $x$ —
        $f(x_n) \to f(x)$ and $g(x_n) \to g(x)$.
      uses: [continuous]
    - text: |
        These are sequences of real numbers, so the algebra of limits (Thm 12.2–12.9) applies:
        $f(x_n) + g(x_n) \to f(x) + g(x)$, $f(x_n)\,g(x_n) \to f(x)\,g(x)$, $a\,f(x_n) \to a\,f(x)$,
        and, when $g$ is never $0$, $f(x_n)/g(x_n) \to f(x)/g(x)$.
      uses: [continuous]
    - text: |
        For $|f|$, the triangle inequality gives $\big||f(x_n)| - |f(x)|\big| \le |f(x_n) - f(x)| \to 0$.
      uses: [continuous]
    - text: |
        So each combination sends every sequence converging to $x$ to one converging to its
        value at $x$. By Thm 40.2 each is continuous at $x$, and $x$ was arbitrary.
---
