# Book notes (~/math/books)

Books found (2026-12-31): 3. Checked 2027-01-01: the same 3, no new book. Scan for new ones each quiz.

| Book | Status |
|---|---|
| Duistermaat and Kolk, Multidimensional Real Analysis I | Text extracts well. Read so far: first half of 1.8, the theorem and proof in 2.9.3, Exercises 2.65 and 5.47 |
| Lay, Analysis with an Introduction to Proof | Scanned, 394 pages, no text layer: must be read as page images. Read 2027-01-01: contents, preface, Chapter 1 (pp. 1-35), hints pp. 362-363 |
| Combinatorial Species and Tree-like Structures | Scanned, 238 PDF pages, no text layer. Not read |

## Duistermaat and Kolk
- Compact is defined by sequences (1.8.1). Picture: compact sets behave like finite sets, a weak infinite pigeonhole principle.
- Chain used for the spectral theorem: closed and bounded = compact (1.8.4) -> continuous image of compact is compact (1.8.3) -> max attained (1.8.8).
- 1.8.3 by sequences: lift y_k to x_k, take a convergent subsequence, push the limit forward.
- 1.8.6 proper + continuous implies closed map; 1.8.7 continuous bijection from a compact set is a homeomorphism.
- 1.8.10 all norms on R^n are equivalent: a good application of 1.8.8.
- Spectral Theorem 2.9.3: maximize the Rayleigh quotient R(x) = <Ax,x>/<x,x>. It is constant along rays, so the sphere is enough;
  grad R(a) = 0 gives Aa = R(a)a. Then A preserves the complement of a; induct. No characteristic polynomial needed.
- Exercise 2.65: one-variable route, curve (a + th)/sqrt(1+t^2) on the sphere with h orthogonal to a. Exercise 5.47: third proof.

## Lay, Analysis with an Introduction to Proof (4th ed.)
Read 2027-01-01, as page images: contents (v-vii), preface (ix-x), all of Chapter 1 (pp. 1-35, Sections 1-4), and the hints on pp. 362-363. Nothing else.
Finding a page: PDF page = book page + 9 (checked at pp. 1-36 and 362-363). Next: Section 5 (p. 36), or jump to Section 23.

### Main ideas of Chapter 1
- Connectives (Section 1): an implication fails only when its hypothesis is true and its conclusion false. So "not (p => q)" is "p and not q", not another implication. "And" and "or" swap under negation.
- Negation depends only on the form of a sentence: you can negate a definition before you understand its terms (Example 1.7, p. 6).
- Quantifiers (Section 2): to negate, move "not" inward one step at a time; each "for all" becomes "there exists" and the reverse. Lay does this line by line for uniform convergence (Example 2.3(c), p. 13).
- A variable in an "if" with no quantifier carries a hidden "for all" (p. 12). Forgetting it loses a "there exists" in the negation.
- Order matters: "for all x there is y > x" is true in R, "there is y > x for all x" is false (p. 14).
- Proof as a bridge (Section 3, p. 20): work back from the conclusion ("what would give me this?") and forward from the hypothesis until they meet.
- Contrapositive is equivalent to the original; converse and inverse are not (pp. 21-22). Many examples never prove "for all"; one counterexample refutes it (pp. 18-19).
- Section 4: for "for all", take an arbitrary member; for "there exists", usually build one. Also contradiction, cases, and "p => (q or r)" proved as "p and not q => r" (pp. 27-31). Find delta working backward, then write the proof forward (Example 4.1, pp. 27-28).

### Quiz questions: negating quantified statements
Session 8, Q7 had the quantifiers wrong in "not uniformly continuous". Suggested order:
| Where | Paraphrase | Why it is useful |
|---|---|---|
| Ex. 2.8, p. 16 | Four orders of quantifiers on f(x) = y; which says f is constant? | Warm-up on order. (c) is constant; (b) holds for every function; (d) says surjective |
| Ex. 2.3(e), p. 15 | Negate: for all x in A there is y < k with 0 < f(y) < f(x) | The bound y < k stays; the double inequality becomes an "or". Answer p. 363 |
| Ex. 2.17, p. 17 | Continuity at c: write in symbols, then negate | Answer p. 363. Do it before 2.18 |
| **Ex. 2.18, p. 17** | Uniform continuity on S: symbols, then negate | Targets the recorded gap. No answer in the book. Mine: there is eps > 0 such that for all delta > 0 there are x, y in S with abs(x-y) < delta and abs(f(x)-f(y)) >= eps |
| Ex. 2.17 with 2.18 | Put both negations side by side: what changed? | Contrast: in 2.17 c is fixed in advance, in 2.18 both points may depend on delta |
| Example 2.3(c), p. 13 | Negate uniform convergence, one step per line | Good app format: one quantifier at a time |
| Ex. 2.3(f), p. 15 | Negate: if n > N, then for all x in S, abs(f_n(x)-f(x)) < eps | Find the hidden quantifier. The hint (p. 363) treats n as fixed; by the rule on p. 12 it should begin "there is n". Compare the answer to Practice 2.4(c), p. 14, which includes it |
| Ex. 2.5(a), (b), p. 15 | True or false: there is x such that for all y there is z (then: for all y and all z) with x + y = z | One quantifier changes the answer: true, then false (p. 363) |
| Ex. 1.3(g) and 1.4(g), p. 8 | Negate "compact => closed and bounded" and its converse | Easy repeat of "p and not q" |

### Quiz questions: does the last line follow?
- Ex. 4.11(a), p. 33 and 4.12(b), p. 34: "proofs" that prove the converse. Each is paired with a correct proof (4.11(b), 4.12(a)), so ask which one works and why.
- Ex. 4.15, p. 34: rational times irrational is irrational. The proof divides by x without x nonzero. The printed last line also says "xy must be rational" where "irrational" is meant; fix this before using it.

### Small errors noticed
Hint 1.3(f), p. 362, says f(x) where the exercise has f(A).

### Contents mapped to topics (from the table of contents; only Chapter 1 read)
| Topic | Sections (page) |
|---|---|
| Logic, negation, proof methods | 1 (1), 2 (11), 3 (17), 4 (26) |
| Sets, relations, functions, cardinality, set axioms (optional) | 5 (36), 6 (50), 7 (60), 8 (77), 9 (90) |
| Induction, ordered fields, completeness | 10 (99), 11 (108), 12 (117) |
| Topology of R, compact sets, metric spaces (optional): closure and compactness questions | 13 (129), 14 (138), 15 (146) |
| Sequences: convergence, limit theorems, monotone and Cauchy, subsequences | 16 (156), 17 (165), 18 (174), 19 (181) |
| Limits, continuity, maximum on a compact set | 20 (190), 21 (199), 22 (209) |
| Uniform continuity; continuity in metric spaces (optional) | 23 (216), 24 (223) |
| Derivative, Mean Value Theorem, L'Hospital, Taylor | 25 (231), 26 (241), 27 (251), 28 (259) |
| Riemann integral, Fundamental Theorem | 29 (268), 30 (277), 31 (286) |
| Series, tests, power series | 32 (294), 33 (302), 34 (312) |
| Uniform convergence: uniform limit theorem, power series | 35 (319), 36 (329), 37 (338) |
| Glossary, references, hints, index | 347, 361, 362, 380 |
