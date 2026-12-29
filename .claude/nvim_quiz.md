# Neovim motions: quiz log

Scores: 0 = missed, 1 = partial, 2 = solid

| Date | Motion / command | Scenario | Score | Notes |
|---|---|---|---|---|
| 2026-12-28 | `ci"` | Replace a string's contents, keep quotes, end in insert mode | 2 | Immediate and correct, explained each key. |
| 2026-12-28 | `*`, `n`, `.` with `ciw` or `cgn` | Selectively rename a word, change or skip each | 0.5 | Guessed `c/total` then `n`. Knew search + n was involved; missed `*`, `.`, and that `c/pat` changes up to the match. |
| 2026-12-28 (session 2) | `*`/`/`, `N`, `ciw`, `n`, `.` | Change 1st and 3rd of three matches | 1 | Improved: used `/`, `ciw`, and `nn` to skip. Used `p` for previous (it pastes; `N` is previous), Enter instead of Esc to leave insert mode, retyped the change instead of `.`. |
| 2026-12-28 (session 2) | `f`/`t`, `C`, `d$` | Truncate a sentence at the first comma, keep the period | 1 | `3wd$i.`: right plan (count + `d$`), off by one word (needed `4w`, punctuation counts as a word), `i` instead of `a` at end of line. Did not use `f,`, `dt.`, or `C`. |

## Mastered / comfortable
- `ci"` (operator + inner text object)

## Struggling
- `f`/`t` with operators (`f,dt.`), `C`; `i` vs `a`/`A` after deleting to end of line
- Search + change + dot-repeat workflow (`*`, `ciw`, `n`, `.`, `cgn`)

## Repeat schedule
- `f`/`t` + operator: next session, then 2-3 sessions later
- `*` / `N` / `ciw` / `n` / `.`: next session, then 2-3 sessions later, then about a week later
- `cgn`: after the `ciw` version is solid
- Text objects: move on to `a` vs `i`, brackets, `it`, `ip`
