---
title: One-sided Limits
short: A limit exists exactly when the limits from the left and from the right exist and agree.
unit: continuity
order: 3
status: draft
source: Lecture 7 · Thm 32.2

statement: >-
  Let $f : X \to \mathbb{R}$ and let $a$ be [[two-sided]] accumulation point of $X$. Then
  $\lim_{x \to a} f(x) = L$ if and only if [[conclusion]].
conclusion: $\lim_{x \to a^-} f(x) = L = \lim_{x \to a^+} f(x)$

hypotheses:
  - id: two-sided
    label: both a left and a right
    meaning: >-
      There are points of $X$ arbitrarily close to $a$ on each side, so that both one-sided
      limits make sense.

proof:
  note: Thm 32.2 is stated in lecture without proof. The argument below is the standard one.
  steps:
    - text: |
        **Suppose $\lim_{x \to a} f(x) = L$.** Given $\varepsilon > 0$ there is $\delta > 0$ with
        $|f(x) - L| < \varepsilon$ whenever $x \in X$ and $0 < |x - a| < \delta$.
    - text: |
        In particular this holds for the points with $0 < a - x < \delta$, just to the left of
        $a$, and for those with $0 < x - a < \delta$, just to the right. Since $a$ is both a left
        and a right accumulation point, both one-sided limits are defined, and both equal $L$.
      uses: [two-sided]
    - text: |
        **Suppose both one-sided limits equal $L$.** Given $\varepsilon > 0$, choose $\delta_1$
        that works from the left and $\delta_2$ that works from the right, and let
        $\delta = \min\{\delta_1, \delta_2\}$.
    - text: |
        Any $x \in X$ with $0 < |x - a| < \delta$ lies either just left of $a$ or just right of
        it, and in either case $|f(x) - L| < \varepsilon$. Being a left accumulation point, $a$
        is in particular an accumulation point of $X$, so the two-sided limit makes sense, and
        it equals $L$.
      uses: [two-sided]
---
