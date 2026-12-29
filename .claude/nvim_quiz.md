# Neovim motions: quiz log

Scores: 0 = missed, 1 = partial, 2 = solid

| Date | Motion / command | Scenario | Score | Notes |
|---|---|---|---|---|
| 2026-12-28 | `ci"` | Replace a string's contents, keep quotes, end in insert mode | 2 | Immediate and correct, explained each key. |
| 2026-12-28 | `*`, `n`, `.` with `ciw` or `cgn` | Selectively rename a word, change or skip each | 0.5 | Guessed `c/total` then `n`. Knew search + n was involved; missed `*`, `.`, and that `c/pat` changes up to the match. |
| 2026-12-28 (session 2) | `*`/`/`, `N`, `ciw`, `n`, `.` | Change 1st and 3rd of three matches | 1 | Improved: used `/`, `ciw`, and `nn` to skip. Used `p` for previous (it pastes; `N` is previous), Enter instead of Esc to leave insert mode, retyped the change instead of `.`. |
| 2026-12-28 (session 2) | `f`/`t`, `C`, `d$` | Truncate a sentence at the first comma, keep the period | 1 | `3wd$i.`: right plan (count + `d$`), off by one word (needed `4w`, punctuation counts as a word), `i` instead of `a` at end of line. Did not use `f,`, `dt.`, or `C`. |
| 2026-12-29 (session 3) | `f`, `D`, `F(`, `ciw` | Delete from `#` to end of line, then go back and change the first argument | 1 | `f#d$` right and unprompted (`D` is shorter). Then `b(ciwx`: used `(` (sentence motion) where `F(l` was needed, so it would change the wrong word. |
| 2026-12-29 (session 3) | `*`, `N`, `ciw`, `n`, `.` | Rename matches 1, 2, 4 of four; skip 3 | 1 | `*Nciwdata*.*.`: used `*`, `N`, `ciw` and `.` unprompted (big improvement). Omitted Esc; pressed `*` again instead of `n` (it searches the NEW word); did not skip match 3 (`nn`). |
| 2026-12-29 (session 4) | `F(`, `l`, `ciw` | From end of line, go back and change the first argument | 1.5 | `F(` right and unprompted (missed in session 3). First try omitted `l`, so `ciw` acted on the `(`; fixed after seeing the resulting text. Omitted Esc both times. |
| 2026-12-29 (session 4) | `*`, `N`, `ciw`, `n`, `.` | Rename matches 1, 3, 4 of four; skip 2 | 1 | First `*Nciwdata<Esc>nn..`: Esc, `n` and the `nn` skip all right, but no `n` between the dots. Retry `n.n.` fixed that but lost the skip (changes match 2, misses 4). Correct: `nn.n.`. |

## Mastered / comfortable
- `ci"` (operator + inner text object)

## Struggling
- `f`/`t` with operators (`f,dt.`), `C`; `i` vs `a`/`A` after deleting to end of line
- Search + change + dot-repeat workflow (`*`, `ciw`, `n`, `.`, `cgn`)

## Repeat schedule
- `F`/`T` (backward find): in 2 sessions; try `T(` to land just after the paren (`F(` now recalled)
- Ending a change with Esc: watch in every question (omitted in sessions 3 and 4)
- `t` + operator (`dt.`), `D`/`C`: in 2-3 sessions (`f` + `d$` now solid)
- `*` once, then `n` / `.` (focus: `.` does not move; decide "n" or "n." at each match): next session, then 2-3 sessions later
- `cgn`: after the `ciw` version is solid
- Text objects: move on to `a` vs `i`, brackets, `it`, `ip`
