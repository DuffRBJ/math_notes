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
| 2026-12-30 (session 5) | Markov => Chebyshev (repeat) | theorem + derivation | 1.5 | No hint. Markov exact, with X >= 0 and a > 0 (fixed). First try stopped at P((X-mu)^2 >= eps), the same step as before; after a prompt, used eps^2 and finished. Did not say why the two events are equal, though asked. |
| 2026-12-30 (session 5) | Lagrange's theorem; prime order implies cyclic | theorem + proof + application | 1.5 | No hint. Statement and corollary right (used c != e). Coset partition structure right; first try left the algebra for tH = sH open ("somehow combine") and asserted equal sizes. Both fixed after one prompt: th = s h1 h2^-1 h, and cancellation for injectivity. Did not write the final count |G| = [G:H]|H|. Slip: ge = e for ge = g. |
| 2026-12-31 (session 6) | x^2 is not uniformly continuous on R (repeat) | negated definition + proof | 1 | No hint. Right strategy (eps = 1, points 1/n apart, x large). Negation had abs(x-y) > delta instead of < delta; pointed out, not restated. Factored the difference as (2x+1/n)x; after a check at x = 1, corrected to 2x/n + 1/n^2 and found a valid x. Did not link 1/n back to delta. |
| 2026-12-31 (session 6) | First Isomorphism Theorem; det on GL_n(R) | theorem + proof + application | 1.5 | No hint. Statement right; proof covers all four checks. Gaps: codomain H instead of Im phi; used coset representatives without noting that g_i g_j may not be one; used g_i g_j^-1 (right cosets) without citing normality. Part (c) skipped at first; then kernel, image and conclusion right, but no matrix given to show surjectivity. |
| 2026-12-31 (session 7) | Chebyshev and the Chernoff bound from Markov (repeat + transfer) | derivation + proof | 1.5 | No hint. Threshold eps^2 and the event equivalence given unprompted (missed in sessions 2, 3 and 5). Wrote >= for the final bound; fixed after a nudge. First answer omitted the reason for the equivalence and part (b); then gave both correctly (increasing functions, t > 0). Did not state that e^{tX} >= 0 is what Markov needs. |
| 2026-12-31 (session 7) | Symmetric matrices: orthogonal eigenvectors; spectral theorem | proof + statement | 1.5 | No hint. Self-adjointness and orthogonality for distinct eigenvalues right and quick (wrote x, y for v, w). Spectral theorem: first gave only real eigenvalues and diagonalizable; after a nudge, "orthogonally diagonalizable", without writing A = Q Lambda Q^T. |
| 2026-12-31 (session 8) | First Isomorphism Theorem applied: R/Z and S^1; Q/Z (repeat + transfer) | proof + description | 1.5 | No hint. e^{2 pi i t}, homomorphism, kernel and the wrapping picture right at once. Omitted surjectivity though asked; after a nudge, right idea, but checked f(theta) = e^{i theta} instead of t = theta/(2 pi). Q/Z: "all powers of all roots of unity" (right set, redundant); then "generated by primitive roots" (also right). |
| 2026-12-31 (session 8) | Not uniformly continuous: negation, sin(x^2), unbounded derivative (repeat + transfer) | negated definition + proof + counterexample | 1.5 | No hint. Proof for sin(x^2) right (sqrt(2 pi n), sqrt(2 pi n + pi/2)); gave the conjugate argument when asked. sqrt(x) counterexample right at once, with compactness (should use (0,1]). Negation wrong: "for every eps there is a delta" in place of "there is an eps such that for every delta"; the inequality error from session 6 is fixed. Nudge on this went unanswered, so the correction was given. |
| 2027-01-01 (session 9) | THREAD piece 4: a maximizer of x^T A x on the unit sphere is an eigenvector (new) | proof in three parts | 1.5 | No hint; asked for an easier way in (a). First claimed grad q = 0 at v (ignored the constraint); then right via f having a maximum at 0. Differentiated sin(2t) as sin(2t), fixed after a nudge. Av orthogonal to every h perp to v, lambda = q(v), and lambda is the largest eigenvalue: right, no nudge. Cited U and U^perp meeting only in 0, where (U^perp)^perp = U (or R^n = U + U^perp) is needed; explained. |
| 2027-01-01 (session 9) | Independence of eigenvectors; n distinct eigenvalues implies diagonalizable; converse (repeat) | proof + corollary + counterexample | 1.5 | No hint. Minimal-relation proof right, with distinctness used. Again did not show the shorter relation is nontrivial (same gap as sessions 3 and 4); after a nudge, right: a single nonzero coefficient would force a zero eigenvector. (b) and (c) left out of the first answer, then both right (identity matrix). |
| 2027-01-01 (session 10) | THREAD piece 5: A symmetric preserves the complement of an eigenvector; R^n = span(v) + v^perp; block form (new) | proof + counterexample + structure | 1.5 | No hint. Invariance of v^perp and the nonsymmetric counterexample [0 1; 0 1] right at once; block form right, each zero with its fact. Splitting x = cv + w: assumed the direct sum, which is the claim; c described as a ratio of lengths (loses the sign). After a nudge, asked to move on and come back; short proof shown. |

## Strengths
- Knows what delta depends on in each definition; picks good counterexamples.
- Picks the right structural proof strategy quickly.
- Session 4: non-normal subgroup and [0,2pi) -> S^1 both produced and justified without hints.
- Quantifier order: exact for uniform continuity in session 4 (notes quiz), after a slip in session 1.

## Weaknesses / watch
- Algebra slips that a quick check would catch (session 6: v0/(2g) in physics, (2x+1/n)x here). Cue: test one easy value, or the units, before moving on.
- Stating hypotheses (e.g. X >= 0 in Markov).
- Quantifier order when stating definitions precisely.
- Producing and justifying counterexamples (x^2 not UC, proper maps, non-normal subgroup).
- Proof sketches: name the strategy but skip the key verification step.
- Main pattern (session 4): the proof structure is right, but the fact that makes the last step work goes unstated. Eigenvectors: why the shorter relation is nontrivial. UC on compact sets: why the two limits agree. Cue: "why is this line true?" at the final step. Session 5: same pattern in Chebyshev and Lagrange; each gap was closed after one targeted prompt.
- Constrained maximum vs grad = 0 (session 9): recheck when Lagrange multipliers come up. Also: if a result never used a key hypothesis, look for an error.
- Counterexamples are improving; keep testing, proper maps still to recheck.

## Repeat schedule
- THREAD, spectral theorem proof (learner's request): see learning/thread-spectral-theorem.md. One piece in most sessions; pieces 3 to 5 done in sessions 8 to 10, except the splitting x = cv + w (left open, learner wants to come back): open session 11 with it, then piece 6; assemble about session 12 or 13
- Markov / Chebyshev / Chernoff: the old gap is closed; check in about 4 sessions by use (e.g. a sample size from Chebyshev). Listen for: Y >= 0 stated
- Non-normal subgroup: solid in session 4; light check in about 4 sessions (e.g. why index 2 implies normal)
- Independence of eigenvectors: in 4-5 sessions, no cue given (listen for: the new relation is nontrivial because v != 0; missed on the first try in sessions 4 and 9)
- Negating quantified definitions: session 9 or 10, as a short item on a different definition (e.g. not continuous at a, not Cauchy); listen for: every quantifier flips. Proofs of failure of uniform continuity are now good
- Lagrange: shown in session 10 but not attempted (the learner had to leave); ask it first in session 11, with the negation of continuity at c; still typeset in learning/app/board/q.tex. Originally: in 2-3 sessions (listen for: equal coset sizes and the final count). Follow-up: is the converse true? (A_4 has no subgroup of order 6)
- First Isomorphism Theorem: in 2-3 sessions, with sign on S_n or C*/S^1 (listen for: image shown to be everything, missed in sessions 6 and 8)
- Spectral theorem statement (A = Q Lambda Q^T, orthonormal columns): recall it along the way in the thread. Follow-up: positive semidefinite iff all eigenvalues >= 0

## Topics covered
- Analysis: continuity, uniform continuity
- Linear algebra: rank-nullity, eigenvalues / independence of eigenvectors, symmetric matrices / spectral theorem
- Algebra: normal subgroups, kernels, Lagrange's theorem, First Isomorphism Theorem
- Probability: Markov, Chebyshev, Chernoff bound
