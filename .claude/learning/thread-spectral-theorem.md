# Thread: the spectral theorem, piece by piece

Requested by the learner 2026-12-31: understand the proof for real symmetric matrices, later the complex case, and much later the
functional analysis versions. Scatter the pieces over future quizzes, then come back and assemble the proof.

How to use: ask about one piece in most sessions (as one of the 2 math questions, or the notes question when it fits). Say that it belongs to this thread.
Mark the date and score here. Assemble only when every piece has been answered solidly at least once.

## Stage 1: real symmetric matrices
| # | Piece | Status |
|---|---|---|
| 1 | <Ax,y> = <x,Ay> when A^T = A | done in session 7, unprompted |
| 2 | Eigenvectors for distinct eigenvalues are orthogonal | done in session 7, unprompted |
| 3 | A continuous function on a compact set attains its maximum; the unit sphere is compact (analysis.tex) | done in session 8, score 2, no nudge |
| 4 | A maximizer of x^T A x on the unit sphere is an eigenvector, so a real eigenvalue exists (one-variable calculus along a curve, or Lagrange multipliers) | done in session 9, score 1.5 (two nudges: constrained max, derivative of sin 2t); curve cos t v + sin t h |
| 5 | If Av = lambda v, then A maps the orthogonal complement of v into itself (uses piece 1) | done in session 10, no nudge; block form of A also right |
| 5b | Every x is cv + w uniquely, c = <x,v>/<v,v>, w in v^perp | open: assumed in session 10, nudged, postponed by the learner; proof shown. Ask again in session 11 before piece 6 |
| 6 | Gram-Schmidt; Q^T Q = I means orthonormal columns; A restricted to the complement is again symmetric in an orthonormal basis | planned: session 11 |
| 7 | Induction on dimension | with the assembly |
| A | Assembly: the learner writes the full proof of A = Q Lambda Q^T without notes | about session 12 or 13 |

## Stage 2: complex matrices (after stage 1)
- Hermitian inner product; A* ; eigenvalues of a Hermitian matrix are real
- Second route to piece 4: the characteristic polynomial has a complex root, and it must be real
- Unitary diagonalization; normal matrices (A A* = A* A) as the exact condition
- Link to quantum mechanics: observables

## Stage 3: functional analysis (much later)
- Hilbert spaces; the unit ball is not compact in infinite dimensions, so piece 3 breaks
- Compact self-adjoint operators: compactness of the operator rescues piece 3, and the same induction works
- Bounded self-adjoint operators (multiplication operators, spectral measures), then unbounded ones
