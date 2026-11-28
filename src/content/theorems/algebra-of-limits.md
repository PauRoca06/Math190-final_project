---
title: Algebra of Limits
short: Limits respect sums, multiples, products and quotients.
unit: sequences
order: 4
status: draft
source: Lecture 3 · Thm 12.2–12.9

statement: >-
  Let $\{a_n\}$ and $\{b_n\}$ be sequences of real numbers with $\lim a_n = L$ and $\lim b_n
  = M$, all limits being taken as $n \to \infty$. Then (i) $\lim (a_n + b_n) = L + M$; (ii)
  $\lim c\,a_n = cL$ for every $c \in \mathbb{R}$; (iii) $\lim a_n b_n = LM$. If moreover
  [[nonzero]], then [[conclusion]].
conclusion: >-
  (iv) $\lim \tfrac{1}{a_n} = \tfrac1L$, and so, by (iii), (v) $\lim \tfrac{b_n}{a_n} = \tfrac{M}{L}$

hypotheses:
  - id: nonzero
    fixed: true
    label: $L \ne 0$
    meaning: >-
      The limit of the denominator is not zero. (Then $a_n \ne 0$ from some point on, as
      step 5 shows, so $\tfrac1{a_n}$ makes sense eventually.)

proof:
  note: >-
    The lecture proves (iii) and (iv). Parts (i) and (ii) are supplied here; part (v) is
    stated in lecture with the roles of $a_n$ and $b_n$ swapped, and follows from (iii) and
    (iv) as shown.
  steps:
    - text: |
        **(i)** Let $\varepsilon > 0$. Choose $N_1$ with $|a_n - L| < \tfrac\varepsilon2$ for
        $n > N_1$ and $N_2$ with $|b_n - M| < \tfrac\varepsilon2$ for $n > N_2$. For $n$ beyond
        both, the triangle inequality gives
        $|(a_n + b_n) - (L + M)| \le |a_n - L| + |b_n - M| < \varepsilon$.
    - text: |
        **(ii)** If $c = 0$ there is nothing to prove. Otherwise choose $N$ with
        $|a_n - L| < \tfrac{\varepsilon}{|c|}$ for $n > N$; then
        $|c\,a_n - cL| = |c|\,|a_n - L| < \varepsilon$.
    - text: |
        **(iii), when $L = M = 0$.** Let $\varepsilon > 0$. Choose $N_1$ with $|a_n| < 1$ for
        $n > N_1$, and $N_2$ with $|b_n| < \varepsilon$ for $n > N_2$. For $n$ beyond both,
        $|a_n b_n| < 1 \cdot \varepsilon = \varepsilon$.
    - text: |
        **(iii), in general.** Write
        $a_n b_n = (a_n - L)(b_n - M) + L\,b_n + M\,a_n - LM$. The first product tends to $0$
        by the case just done, since $a_n - L \to 0$ and $b_n - M \to 0$. A constant sequence
        tends to that constant, so applying (i) repeatedly and (ii) to each term, the whole
        expression tends to $0 + LM + ML - LM = LM$.
    - text: |
        **(iv), the denominator stays away from zero.** Take $\varepsilon = \tfrac{|L|}{2} > 0$:
        there is $N_1$ with $|a_n - L| < \tfrac{|L|}{2}$ for $n > N_1$. Then
        $|L| \le |L - a_n| + |a_n| < \tfrac{|L|}{2} + |a_n|$, so $|a_n| > \tfrac{|L|}{2}$. In
        particular $a_n \ne 0$ for $n > N_1$.
      uses: [nonzero]
    - text: |
        **(iv), the limit.** Let $\varepsilon > 0$ and choose $N_2$ with
        $|a_n - L| < \tfrac{|L|^2 \varepsilon}{2}$ for $n > N_2$. For $n$ beyond $N_1$ and $N_2$,
        $\left|\tfrac1{a_n} - \tfrac1L\right| = \dfrac{|L - a_n|}{|a_n|\,|L|}
        < \dfrac{|L|^2 \varepsilon}{2} \cdot \dfrac{2}{|L|} \cdot \dfrac{1}{|L|} = \varepsilon$,
        using $|a_n| > \tfrac{|L|}{2}$ from the previous step.
      uses: [nonzero]
    - text: |
        **(v)** Write $\tfrac{b_n}{a_n} = b_n \cdot \tfrac1{a_n}$ and apply (iii) to $b_n \to M$ and
        $\tfrac1{a_n} \to \tfrac1L$.
      uses: [nonzero]
---
