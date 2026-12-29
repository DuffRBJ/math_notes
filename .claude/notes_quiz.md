# Notes and outlines: quiz log

Scores: 0 = missed, 1 = partial, 2 = solid

| Date | Source | Item | Type | Score | Notes |
|---|---|---|---|---|---|
| 2026-12-28 | outlines/multi_real_analysis-duistermaat.tex, 1.8 | Proper function | definition | 1 | Definition right (stated for R -> R). Could not recall a continuous non-proper example. |
| 2026-12-28 | spectral_graph.tex | Laplacian quadratic form x^T L x | theorem + proof sketch | 2 | Correct formula; proof by summing single-edge Laplacians; concluded PSD, eigenvalues >= 0. Answered in a rush. |
| 2026-12-28 (session 2) | multi_real_analysis-duistermaat.tex, 1.8 | Proper function (repeat) | definition | 1.5 | Definition and constant-function example solid. x^2 - y^2: right conclusion, but called the preimage of [0,1] open (it is closed) and did not justify unboundedness. |
| 2026-12-28 (session 2) | analysis.tex; Duistermaat 1.7 | Contraction Lemma | theorem + proof sketch | 1.5 | Existence proof and error bound right. Said compact where closed suffices, did not define contraction, skipped uniqueness (tired). |
| 2026-12-29 (session 3) | multi_real_analysis-duistermaat.tex, 1.9 | Disconnected set; two-point surjection characterization | definition + proof | 1.5 | Characterization and both directions right. Omitted "nonempty" in the definition. Applied example given: GL_n(R) and sign(det). |
| 2026-12-29 (session 3) | analysis.tex; Duistermaat 1.7 | Contraction: definition, uniqueness, strict-inequality variant (repeat) | theorem + proof | 2 | Definition precise. Uniqueness right (should say x != y; wrote < for <=). Variant: right that uniqueness holds and existence can fail, with the right reason; no explicit example. Applied example given: PageRank. |
| 2026-12-29 (session 4) | multi_real_analysis-duistermaat.tex, 1.5 | Homeomorphism; continuous bijection that is not one | definition + counterexample | 2 | No hint. [0,2pi) -> S^1 with a sequence argument at (1,0). Applied example given: continuity of rotation representations in neural networks. |
| 2026-12-29 (session 4) | analysis.tex; Duistermaat 1.8 | Continuous on compact implies uniformly continuous | theorem + proof | 1.5 | No hint; asked for a break. Statement and quantifier order exact. Sequence proof right, and both uses of compactness named. Did not say that the two subsequences share a limit (from abs(x_n - y_n) -> 0), which is why the difference of values tends to 0. Applied example given: Riemann integrability and grid approximation. |

## Strengths
- Contraction Lemma: existence via Cauchy + geometric series + continuity; uniqueness; good intuition for why the strict-inequality version fails
- Graph Laplacian: edge decomposition and PSD conclusion
- Homeomorphism: definition, standard counterexample and the reason it works
- Uniform continuity: exact definition and correct negation

## Struggling
- Examples / counterexamples for proper maps

## Repeat schedule
- Contraction Lemma: solid; light check in about 5 sessions (ask for a strict-inequality map with no fixed point, e.g. x + 1/x)
- Continuous but not proper example, with reason: in 2-3 sessions (improved)
- Laplacian follow-up: multiplicity of eigenvalue 0 = number of connected components
- Disconnected set (listen for "nonempty"): in 3-4 sessions, via "continuous image of a connected set is connected"
- Follow-up once solid: proper + continuous implies closed
- Homeomorphism: light check in about 4 sessions, via "continuous bijection from a compact set is a homeomorphism"
- Continuous on compact implies UC: in 2-3 sessions (listen for: same subsequence indices, common limit); could ask for the open cover proof

## Sources used
- multi_real_analysis-duistermaat.tex (1.5, 1.8, 1.9)
- spectral_graph.tex (Laplacian)
- analysis.tex (Contraction Lemma, uniform continuity on compact sets)
