---
title: An Inner Product Defines a Norm
short: The square root of ⟨v, v⟩ is a genuine length.
unit: metric
order: 3
status: draft
source: Lecture 9 · Corollary to Thm 71.4

statement: >-
  If $\langle \cdot, \cdot \rangle$ is an [[inner]] on a real vector space $V$, then
  [[conclusion]].
conclusion: $\|v\| = \langle v, v \rangle^{1/2}$ is a norm on $V$

hypotheses:
  - id: inner
    label: inner product
    meaning: >-
      It satisfies (P1) $\langle v, v \rangle \ge 0$ with equality only for $v = 0$, (P2)
      symmetry, and (P3) bilinearity.

proof:
  steps:
    - text: |
        **(N1)** By (P1), $\langle v, v \rangle \ge 0$ with equality only when $v = 0$, so its
        square root $\|v\|$ is $\ge 0$ and is $0$ only when $v = 0$.
      uses: [inner]
    - text: |
        **(N2)** By bilinearity and symmetry (P3, P2),
        $\|\lambda v\| = \langle \lambda v, \lambda v \rangle^{1/2} = \left(\lambda^2 \langle v, v \rangle\right)^{1/2} = |\lambda|\,\|v\|$.
      uses: [inner]
    - text: |
        **(N3)** Expanding the same way,
        $\|v + w\|^2 = \langle v + w, v + w \rangle = \|v\|^2 + \|w\|^2 + 2\langle v, w \rangle$.
      uses: [inner]
    - text: |
        By Cauchy–Schwarz (Thm 71.4 — $\langle v, w \rangle \le \|v\|\,\|w\|$), this is at most
        $\|v\|^2 + \|w\|^2 + 2\|v\|\,\|w\| = (\|v\| + \|w\|)^2$.
      uses: [inner]
    - text: |
        Both sides are non-negative, and taking square roots preserves order between
        non-negative numbers, so $\|v + w\| \le \|v\| + \|w\|$.
---
