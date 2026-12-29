# Math definitions & theorems: quiz log

Scores: 0 = missed, 1 = partial, 2 = solid

| Date | Topic | Type | Score | Notes |
|---|---|---|---|---|
| 2026-12-28 | Continuity vs uniform continuity (metric spaces) | definition | 1.5 | Key idea and examples right. Said to "remove" the "for every y" instead of moving it after delta; gave no reason why x^2 fails. |
| 2026-12-28 | Rank-nullity | theorem + proof sketch | 1.5 | Right theorem and strategy (complement / quotient); knew V need not be finite-dim. Wrote dim(rank T) for dim(im T); said bijection, not linear iso; skipped why T restricted to the complement is an iso onto im T. |
| 2026-12-28 (session 2) | Normal subgroups; kernels are normal | definition + short proof | 1.5 | Definition and kernel proof right (showed one containment; small notation slips). Asked for a NON-normal subgroup, gave A_n in S_n, which is normal. |
| 2026-12-28 (session 2) | Markov => Chebyshev | theorem + proof sketch | 1 | Used a hint. Markov proof right, but omitted X >= 0 and a > 0. Chebyshev: chose (X-mu)^2 correctly, then wrote E[Y^2] = E[Y]^2 and used the wrong threshold; did not finish. |
| 2026-12-29 (session 3) | Markov => Chebyshev (repeat) | theorem + derivation | 1.5 | No hint. Markov: X >= 0 stated this time, indicator proof right; wrote a >= 0 (needs a > 0). Chebyshev statement right, and knew to apply Markov to (X-mu)^2, but did not finish: missed the event equality with threshold eps^2. |
| 2026-12-29 (session 3) | Eigenvectors for distinct eigenvalues are independent | definition + proof | 1 | Definition right, including x != 0. Proof valid for k = 2 only; did not treat general k (induction / minimal dependence). |
| 2026-12-29 (session 4) | Non-normal subgroup (repeat) | example + verification | 2 | No hint. <(12)> in S_3, conjugated by (23) to get <(13)>. Correct; wrote <13> for <(13)>. |
| 2026-12-29 (session 4) | Independence of eigenvectors, general k (repeat) | proof | 1.5 | No hint. Minimal-relation proof right for general k. Did not show at first that the shorter relation is nontrivial; when asked, used distinct eigenvalues correctly but did not say how v != 0 is used (it forces a second nonzero coefficient). |

## Strengths
- Knows what delta depends on in each definition; picks good counterexamples.
- Picks the right structural proof strategy quickly.
- Session 4: non-normal subgroup and [0,2pi) -> S^1 both produced and justified without hints.
- Quantifier order: exact for uniform continuity in session 4 (notes quiz), after a slip in session 1.

## Weaknesses / watch
- Stating hypotheses (e.g. X >= 0 in Markov).
- Quantifier order when stating definitions precisely.
- Producing and justifying counterexamples (x^2 not UC, proper maps, non-normal subgroup).
- Proof sketches: name the strategy but skip the key verification step.
- Main pattern (session 4): the proof structure is right, but the fact that makes the last step work goes unstated. Eigenvectors: why the shorter relation is nontrivial. UC on compact sets: why the two limits agree. Cue: "why is this line true?" at the final step.
- Counterexamples are improving; keep testing, proper maps still to recheck.

## Repeat schedule
- Derive Chebyshev from Markov (only the last step was missing): in 2 sessions (session 5)
- Non-normal subgroup: solid in session 4; light check in about 4 sessions (e.g. why index 2 implies normal)
- Independence of eigenvectors: in about 3 sessions (listen for: why the shorter relation is nontrivial, and where v != 0 is used)
- Prove x^2 is not uniformly continuous on R (light repeat): in 2-3 sessions

## Topics covered
- Analysis: continuity, uniform continuity
- Linear algebra: rank-nullity, eigenvalues / independence of eigenvectors
- Algebra: normal subgroups, kernels
- Probability: Markov, Chebyshev
