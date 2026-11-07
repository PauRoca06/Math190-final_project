---
title: Compact ⟺ Sequentially Compact
short: For metric spaces, finite subcovers and convergent subsequences say the same thing.
unit: compactness
order: 1
status: draft

statement: >-
  A [[metric]] space is compact if and only if it is [[conclusion]].
conclusion: sequentially compact

formal: |
  For a metric space $(M,d)$ the following are equivalent: (i) every open cover of $M$
  has a finite subcover; (ii) every sequence in $M$ has a subsequence converging to a
  point of $M$.
source: Lecture 12 · Thm 43.5

hypotheses:
  - id: metric
    label: metric
    meaning: >-
      The topology comes from a distance function $d$, so balls $B_\varepsilon(x)$ are
      available and convergence of sequences is enough to detect closure.

proof:
  idea: |
    Forwards: a sequence with no convergent subsequence lets you shrink a ball around
    every point until it holds only finitely many terms, and finitely many such balls
    cannot hold the whole sequence. Backwards: sequential compactness gives both total
    boundedness and a uniform radius that fits inside some cover element.
  steps:
    - text: |
        **(i) $\Rightarrow$ (ii).** Suppose $M$ is compact but some $\{x_n\}$ has no convergent
        subsequence.
      uses: [metric]
    - text: |
        *Claim 1.* For each $y \in M$ there is $\varepsilon > 0$ with
        $\{n : x_n \in B_\varepsilon(y)\}$ finite. Otherwise every ball $B_{1/k}(y)$ would contain
        $x_n$ for infinitely many $n$, and choosing $n_k$ increasing with $x_{n_k} \in B_{1/k}(y)$
        would give a subsequence converging to $y$.
      uses: [metric]
    - text: |
        Let $\varepsilon_y$ be as in Claim 1. Then $M = \bigcup_{y \in M} B_{\varepsilon_y}(y)$, and by
        compactness $M = \bigcup_{i=1}^n B_{\varepsilon_{y_i}}(y_i)$ for some $y_1, \dots, y_n$.
    - text: |
        But then $\{n \in \mathbb{N} : x_n \in M\} = \mathbb{N}$ is a finite union of finite sets,
        which is absurd.
    - text: |
        **(ii) $\Rightarrow$ (i).** Call $M$ *totally bounded* if for every $\varepsilon > 0$ it is a
        union of finitely many $\varepsilon$-balls.
    - text: |
        *Claim 2.* Sequentially compact $\Rightarrow$ totally bounded. Pick $x_1$; if
        $B_\varepsilon(x_1) \ne M$ pick $x_2$ outside it, and continue. If this never stopped, the
        resulting $\{x_n\}$ would satisfy $d(x_n, x_m) \ge \varepsilon$ for $n \ne m$ and so have no
        convergent subsequence.
      uses: [metric]
    - text: |
        *Claim 3 (Lebesgue number).* Given an open cover $\mathcal{U}$, there is $\varepsilon > 0$
        such that every $x \in M$ has $B_\varepsilon(x) \subset U$ for some $U \in \mathcal{U}$.
        Otherwise for each $n$ there is $x_n$ with $B_{1/n}(x_n)$ inside no member of $\mathcal{U}$;
        passing to a convergent subsequence $x_{n_k} \to x$ and taking $U \ni x$ with
        $B_\delta(x) \subset U$ gives $B_{1/n_k}(x_{n_k}) \subset B_\delta(x) \subset U$ for large $k$.
      uses: [metric]
    - text: |
        Now take $\varepsilon$ from Claim 3. By Claim 2, $M = \bigcup_{i=1}^n B_\varepsilon(x_i)$, and
        each $B_\varepsilon(x_i) \subset U_i$ for some $U_i \in \mathcal{U}$. Then
        $M = \bigcup_{i=1}^n U_i$ is a finite subcover.
      uses: [metric]
---

## Why it matters

Compactness is defined with open covers, but it is almost always *used* through
sequences. This theorem is what licenses that, and it is special to metric spaces: in
general topological spaces the two notions come apart, which is why the hypothesis here
is not decoration.
