---
title: Monotone Convergence Theorem
short: A monotone sequence converges exactly when it is bounded.
unit: sequences
order: 9
status: ready
source: Lecture 4 · Thm 16.2

statement: >-
  If a [[monotone]] sequence $\{a_n\}$ of real numbers is [[bounded]], then [[conclusion]].
  Conversely, every convergent sequence of real numbers is bounded (Thm 13.2).
conclusion: >-
  $\{a_n\}$ converges, and its limit is $\sup\{a_n : n \in \mathbb{N}\}$ if the sequence is
  increasing and $\inf\{a_n : n \in \mathbb{N}\}$ if it is decreasing

hypotheses:
  - id: monotone
    label: monotone
    meaning: >-
      Either $a_n \le a_{n+1}$ for every $n$ (increasing), or $a_n \ge a_{n+1}$ for every
      $n$ (decreasing). The sequence never changes direction.
    counterexample:
      text: |
        Suppose $\{a_n\}$ is not monotone. Then even if it is bounded it can oscillate and never
        settle on a limit. Consider $a_n = (-1)^n$.
      why: |
        It is bounded, since every term is $1$ or $-1$, but it does not converge: it oscillates
        between the two forever.
  - id: bounded
    label: bounded
    meaning: >-
      There is a single number $M$ with $-|M| \le a_n \le |M|$ for every $n$, so the whole
      sequence fits inside one finite range.
    counterexample:
      text: |
        Suppose $\{a_n\}$ is not bounded. Take $a_n = n$, which is increasing, so monotone, but not
        bounded.
      why: |
        As $n \to \infty$ the sequence diverges to infinity, so it does not converge.

proof:
  note: >-
    Three small departures from the lecture. It states the theorem as "convergent if and
    only if bounded"; here the direction that needs the hypotheses is stated as the theorem
    and the other as its converse, since one half of an "if and only if" cannot be dropped
    on its own. Its proof cites "Thm 13.4" for the converse; the result meant is Thm 13.2.
    And the identification of the limit as the supremum appears in the lecture's proof rather
    than its statement; it is stated here because the proof establishes it.
  steps:
    - text: |
        **If the sequence converges, it is bounded.** This is Thm 13.2, which says that
        every convergent sequence is bounded: past some index the terms all sit within $1$
        of the limit, and the finitely many earlier terms have a largest size. Notice that
        this direction never uses monotonicity.
    - text: |
        **If the sequence is bounded, it converges.** Take the increasing case. The set of
        values $X = \{a_n : n \in \mathbb{N}\}$ is not empty and has an upper bound, so the
        Completeness Axiom — every non-empty set of reals that is bounded above has a least
        upper bound — gives us one. Call it $L$.
      uses: [bounded]
    - text: |
        Now take any $\varepsilon > 0$. Because $L$ is the *least* upper bound, the smaller
        number $L - \varepsilon$ fails to be an upper bound, so some term of the sequence
        overshoots it: there is an index $N$ with $L - \varepsilon < a_N$.
      uses: [bounded]
    - text: |
        Because the sequence is increasing, no later term ever drops back below $a_N$. That
        is, $a_N \le a_n$ for every $n > N$.
      uses: [monotone]
    - text: |
        Putting the two facts together, every term past $N$ satisfies
        $L - \varepsilon < a_N \le a_n \le L$. So each such term is within $\varepsilon$ of
        $L$, which is exactly what it means to say the sequence converges to $L$ — and the
        limit is the supremum, as claimed.
      uses: [monotone, bounded]
    - text: |
        A decreasing bounded sequence $\{a_n\}$ gives an increasing bounded sequence
        $\{-a_n\}$, which converges by the argument above; then $a_n = (-1)(-a_n)$ converges
        too, because a constant multiple of a convergent sequence converges (Thm 12.2–12.9 (ii)).
        Its limit is $-\sup\{-a_n\} = \inf\{a_n\}$, the infimum, as claimed.
      uses: [monotone, bounded]
---
