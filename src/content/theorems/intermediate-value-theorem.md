---
title: Intermediate Value Theorem
short: A continuous function on an interval takes every value between two of its values.
unit: compactness
order: 13
status: ready
source: Lecture 14 · Thm 45.6

statement: >-
  Let $D$ be [[interval]], let $f : D \to \mathbb{R}$ be [[continuous]], and let $a < b$ be
  points of $D$ with $f(a) < f(b)$. Then for every $y$ with $f(a) < y < f(b)$, [[conclusion]].
conclusion: there is $x \in D$ with $a \le x \le b$ and $f(x) = y$

hypotheses:
  - id: continuous
    label: continuous
    meaning: $f$ is continuous at every point of $D$.
    counterexample:
      text: |
        Suppose $f$ need not be continuous. Take $D = [0,1]$, which is an interval, and let
        $f(x) = 0$ for $x \in [0,1)$ and $f(1) = 1$, which is not continuous at $1$. With $a = 0$
        and $b = 1$ we have
        $f(a) = 0 < 1 = f(b)$, but for $y = \frac{1}{2}$ there is no $x \in [0,1]$ with
        $f(x) = \frac{1}{2}$, since $f$ only takes the values $0$ and $1$. So the conclusion
        fails.
  - id: interval
    label: an interval
    meaning: >-
      The domain is a whole interval, with no gaps — so, by Thm 45.4, it is connected.
    counterexample:
      text: |
        Suppose we allow $D$ to not be an interval. Take $D = \{0, 1\}$; then we could define the
        function $f(0) = 0$ and $f(1) = 1$. It is continuous, since each point of $D$ is isolated:
        the only point of $D$ within $\frac{1}{2}$ of $0$ is $0$ itself, and likewise for $1$.
        With $a = 0$ and $b = 1$ we have $f(a) = 0 < 1 = f(b)$, but for $y = \frac{1}{2}$ there
        are no values in the domain such that $f(x) = \frac{1}{2}$, since the only points of $D$
        are $0$ and $1$. So the conclusion fails.

proof:
  note: >-
    The lecture's last sentence says $y$ "belongs to $(f(a), f(b))$", which is how $y$ was
    chosen. What is needed, and what is shown in step 3, is that $y$ belongs to $f([a,b])$.

    The lecture takes the domain to be $[a,b]$. Here it is an interval $D$ containing
    $a$ and $b$, so that taking away "an interval" does not leave the brackets asserting
    it anyway; the proof works on $[a,b] \subset D$.
  steps:
    - text: |
        $D$ is an interval containing $a$ and $b$, so it contains every number between them:
        $[a,b] \subset D$. By Thm 45.4 (the connected subsets of $\mathbb{R}$ are exactly the
        points and the intervals), $[a,b]$ is connected.
      uses: [interval]
    - text: |
        $f$ is continuous on $D$, so in particular on $[a,b]$. By Thm 45.5 (a continuous image
        of a connected space is connected), the set of values $f([a,b])$ is connected. It is a subset of $\mathbb{R}$, so by Thm 45.4 again it is a
        point or an interval.
      uses: [continuous]
    - text: |
        It contains the two different numbers $f(a)$ and $f(b)$, so it is not a single point:
        it is an interval. An interval contains every number between any two of its points,
        so it contains $y$. That is, $y = f(x)$ for some $x \in [a,b]$.
---
