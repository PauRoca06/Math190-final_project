---
title: ε–δ Characterisation of Continuity
short: Continuity at a point means nearby inputs give nearby outputs.
unit: continuity
order: 5
status: draft
source: Lecture 7 · Thm 33.3

statement: >-
  Let $f : X \to \mathbb{R}$ with $X \subset \mathbb{R}$, and let $a \in X$. Then $f$ is
  continuous at $a$ if and only if [[conclusion]].
conclusion: >-
  for every $\varepsilon > 0$ there is $\delta > 0$ such that $|f(x) - f(a)| < \varepsilon$
  whenever $x \in X$ and $|x - a| < \delta$

hypotheses: []

proof:
  note: Thm 33.3 is stated in lecture without proof. The argument below is the standard one.
  steps:
    - text: |
        **If $a$ is an accumulation point of $X$,** continuity at $a$ means
        $\lim_{x \to a} f(x) = f(a)$: for every $\varepsilon > 0$ there is $\delta > 0$ with
        $|f(x) - f(a)| < \varepsilon$ whenever $x \in X$ and $0 < |x - a| < \delta$.
    - text: |
        The condition in the theorem is the same except that it also allows $x = a$. At that
        one point $|f(a) - f(a)| = 0 < \varepsilon$ automatically, so the two conditions say
        the same thing.
    - text: |
        **If $a$ is not an accumulation point,** $f$ is continuous at $a$ by definition. The
        $\varepsilon$–$\delta$ condition holds too: not being an accumulation point means some
        $\delta > 0$ has no point $x \in X$ with $0 < |x - a| < \delta$. So the only $x \in X$
        with $|x - a| < \delta$ is $a$ itself, where $|f(a) - f(a)| = 0 < \varepsilon$.
---
