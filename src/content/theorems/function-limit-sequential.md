---
title: Sequential Criterion for Limits
short: A function has limit L at a exactly when it sends every sequence approaching a to one approaching L.
unit: continuity
order: 1
status: ready
source: Lecture 7 · Thm 31.2

statement: >-
  Let $f : X \to \mathbb{R}$ with $X \subset \mathbb{R}$, let $a$ be an accumulation point
  of $X$, and let $L \in \mathbb{R}$. Then $\lim_{x \to a} f(x) = L$ if and only if
  [[conclusion]] for every sequence $\{a_n\} \subset X$ with $a_n \to a$ and [[avoids-a]].
conclusion: $\lim_{n \to \infty} f(a_n) = L$

hypotheses:
  - id: avoids-a
    label: $a_n \ne a$ for every $n$
    meaning: >-
      The sequences being tested never land on the point $a$ itself — matching the
      $0 < |x - a|$ in the definition of a limit.
    counterexample:
      text: |
        Suppose that we allow $a_n = a$ for some $n$. Consider the function $f : \mathbb{R} \to \mathbb{R}$ defined by $f(x) = 0$ for $x \ne a$ and $f(a) = 1$.
      why: |
        Then $\lim_{x \to a} f(x) = 0$, since $f(x) = 0$ whenever $0 < |x - a|$, so $L = 0$; but
        this limit does not coincide with the value $f(a) = 1$. Take the constant sequence $a_n = a$, which converges to $a$. Then $f(a_n) = 1$ for every $n$, so $\lim_{n \to \infty} f(a_n) = 1 \ne L$.
      figure:
        scene:
          type: function
          view: { x: [-1.1, 1.1], y: [-0.35, 1.3] }
          pieces:
            - { f: '0', from: -1.3, to: 0, open: [false, true] }
            - { f: '0', from: 0, to: 1.3, open: [true, false] }
            - { f: '1', from: 0, to: 0 }
          marks:
            - { kind: hline, y: 0, label: '$\lim_{x \to a} f(x) = 0$', tone: muted }
            - { kind: point, x: 0, y: 1, label: '$f(a_n) = f(a) = 1$', tone: fail }
            - { kind: note, x: 0, y: 0, text: '$a$', place: below, tone: muted }
        caption: >-
          The limit at $a$ only looks at the points beside $a$, where $f = 0$. The constant sequence
          $a_n = a$ looks at $a$ itself, where $f = 1$.

example:
  scene:
    type: function
    view: { x: [-1.1, 1.1], y: [-0.35, 1.3] }
    pieces:
      - { f: '0', from: -1.3, to: 0, open: [false, true] }
      - { f: '0', from: 0, to: 1.3, open: [true, false] }
      - { f: '1', from: 0, to: 0 }
    marks:
      - { kind: point, x: 0.8, y: 0, tone: ok }
      - { kind: point, x: 0.4, y: 0, tone: ok }
      - { kind: point, x: 0.2, y: 0, tone: ok }
      - { kind: point, x: 0.1, y: 0, tone: ok }
      - { kind: note, x: 0.45, y: 0, text: '$a_n \to a$, and $f(a_n) = 0$', place: above, tone: ok }
      - { kind: note, x: 0, y: 1, text: '$f(a)$', place: right, tone: muted }
      - { kind: note, x: 0, y: 0, text: '$a$', place: below, tone: muted }
  caption: >-
    A sequence with $a_n \ne a$ only ever sees the values beside $a$, so $f(a_n) \to 0$, the
    limit, whatever $f(a)$ is.

proof:
  steps:
    - text: |
        **Suppose $\lim_{x \to a} f(x) = L$.** Take a sequence $\{a_n\} \subset X$ with
        $a_n \to a$ and $a_n \ne a$, and let $\varepsilon > 0$. By the definition of the limit
        there is $\delta > 0$ with $|f(x) - L| < \varepsilon$ whenever $x \in X$ and
        $0 < |x - a| < \delta$.
    - text: |
        Since $a_n \to a$, there is $N$ with $|a_n - a| < \delta$ for $n > N$. Because no term
        equals $a$, in fact $0 < |a_n - a| < \delta$, so $|f(a_n) - L| < \varepsilon$. Hence
        $f(a_n) \to L$.
      uses: [avoids-a]
    - text: |
        **Suppose instead that $\lim_{x \to a} f(x) = L$ fails.** Then there is some
        $\varepsilon > 0$ for which no $\delta$ works: for every $\delta > 0$ some $x \in X$ has
        $0 < |x - a| < \delta$ but $|f(x) - L| \ge \varepsilon$.
    - text: |
        Apply this with $\delta = \tfrac1n$ for each $n$: it produces $a_n \in X$ with
        $0 < |a_n - a| < \tfrac1n$ and $|f(a_n) - L| \ge \varepsilon$.
    - text: |
        This sequence satisfies $a_n \to a$ — because $\tfrac1n \to 0$, which is the Archimedean
        Property: for every $\varepsilon > 0$ some $\tfrac1N$ is smaller — and $a_n \ne a$, yet
        $f(a_n)$ stays at least $\varepsilon$ away from $L$, so it does not tend to $L$. That
        contradicts the assumption that every such sequence works, so the limit is $L$.
---
