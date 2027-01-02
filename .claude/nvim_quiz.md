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
| 2026-12-30 (session 5) | `*`, `N`, `ciw`, `n`, `.` | Rename matches 1, 2, 4, 5 of five; skip 3 | 2 | `*Nciwbuf<Esc>n.nn.n.`: exact on the first try, including Esc and the skip. Did not write the requested trace. |
| 2026-12-30 (session 5) | `ct,`, `ci(`, `/` + `d$` | Change first argument; replace all arguments; delete from a later word to end of line | 1 | (a) `c,cost`: left out the `t` (`c,` changes back to an earlier f/t target). (b) `ci(items`: right text object. (c) `/if<CR>d$`: correct, and avoided the trap that `fi` stops in "price"; `D` is shorter. Omitted Esc in (a) and (b), though asked to end in normal mode. |
| 2026-12-31 (session 6) | `ct,`, `l`, `dt)` | Replace the first argument, then delete the remaining ones | 1.5 | (a) `ct,subtotal<Esc>` exact, with `t` and Esc (both missed in session 5). (b) Knew the cursor was on the final `l`, but `dt)` without `l` first deletes that character; also an unneeded Esc after `d`. |
| 2026-12-31 (session 6) | `/`, `cgn`, `.`, `n` | Change part of a word in matches 1, 2, 4; skip 3 (new) | 1.5 | `gn` was explained in the question. `/user<CR>` ... `cgnaccount<Esc>n.nn.` right, with Esc and the skip. A stray `ci.account` before `cgn` (unclear if a false start) would break it. Knew why `ciw` fails (`_` is a word character). |
| 2026-12-31 (session 7) | `Fp`, `ciw`, `f#`, `w`, `C` | From end of line, go back and change the first argument; then change the end of a comment | 1.5 | (a) `Fpciwbase<Esc>` exact (valid alternative to `T(`). (b) `f#lc$v2<Esc>`: starts on the space, so gives `#v2`; asked how `c$` works, then diagnosed it. Fix shown: `f#wCv2<Esc>`. Esc right both times. |
| 2026-12-31 (session 7) | `/`, `cgn`, `n`, `.` | Change part of a word in matches 1, 3, 4; skip 2 (repeat, `cgn` not named) | 1.5 | `/tmp<CR>ci.raw<Esc>nn.n.`: skip and repeat pattern exact, Esc right. Wrote `ci.` for `cgn`, as in session 6, so it is a habit and not a typo. After a nudge, recalled `cgn`. |
| 2026-12-31 (session 8) | `l`, `dt)`, `f#`, `w`, `C` | Delete the remaining arguments with the cursor on a character to keep; then replace the end of a comment | 1.5 | (a) `dt)` without `l`, as in session 6; fixed to `ldt)` after a nudge. (b) `f#wC` exact (the step missed in session 7), but omitted Esc; named the mode correctly when asked. Did not state the cursor position, though asked twice. |
| 2026-12-31 (session 8) | `/`, `cgn`, `n`, `.`; then `df_` or `dgn` | Change part of a word in matches 1, 2, 4; then delete a prefix instead | 1.5 | (a) `/raw<CR>cgnsrc<Esc>n.nn.` exact, `cgn` recalled without help (the `ci.` habit did not appear). (b) Right pattern, but `da_` (not a text object); after a nudge, `da"`. Shown: `df_`, and `dgn`. |
| 2027-01-01 (session 9) | `df_`, `dgn`, `n`, `.`, `lct)` | Delete a prefix under the cursor; then in matches 2, 3, 5 (skip the one inside `threshold_`); then replace the last arguments | 1 | `dgn` and `l` before `ct)` recalled unprompted (`l` missed in sessions 6 and 8). First `dgnn.n.`: no skip, so `threshold_max` was changed; fixed to `dgnn.nn.` after seeing the replay. Never gave keys for the prefix under the cursor (`/` starts after it); `df_` shown. (b) `lct)"r--"`: lost the `, ` and omitted Esc; not retried, solution shown. |
| 2027-01-01 (session 9) | `daw`, `di(`, `da(`, `dap` / `dip`, `cit` | Text objects, `i` vs `a` (new) | 1.5 | `daw`, `dib` / `di)`, `da(`, `dap` all right at once, and predicted the two blank lines left by `dip`. Difference between `i` and `a` right. Tag object not known: wrote `cib` (that is the `( )` block); `cit` shown. Omitted the final Esc, though asked for exact keys. |
| 2027-01-01 (session 10) | `df.`; `/`, `N`, `ct_` or `cgn`, `n`, `.` | Delete a prefix through a character; rename part of a word in matches 1, 3, 4 (skip 2), starting on match 1 | 1 | (a) `dap` (paragraph) for `df.`; not retried after a nudge, solution shown. (b) First only the search, no cursor position. After a nudge `/tmp<CR>Nct_path<Esc>nn.n.`: `N`, the skip, `n`/`.` and Esc all right, and `ct_` is a valid alternative to `cgn` here; typed `path` for `raw` (gives path_path). |
| 2027-01-01 (session 10) | `yyp`, `ddp`, `o`; `yiw`, `viwp`, `viwP`, `<C-r>0` | Duplicate, swap and add lines; copy a word over two other words (new) | 1.5 | (a) `Vy$p` and `ddlp` both work (extra `$` and `l`); `o` right, final Esc omitted. (b) First `yw` ... `vwp`, which takes the space and the `)`; after a nudge, `yiw` and `viw` at once. Predicted that `n.` pastes again: it only deletes. Explained: `p` over a selection puts the replaced text in the register; `viwP`, or `ciw<C-r>0<Esc>` then `n.`. |

## Mastered / comfortable
- `ci"` (operator + inner text object)
- `*N` + `ciw` + `n` / `.` with skips: right in session 5; the skip pattern confirmed in sessions 6 and 7

## Struggling
- `f`/`t` with operators (`f,dt.`), `C`; `i` vs `a`/`A` after deleting to end of line
- Choosing `f`/`t` or a text object: `da_` for `df_` (session 8)
- `cgn`: right in session 8 after writing `ci.` in sessions 6 and 7; confirm once more

## Repeat schedule
- Backward find: `F` solid in session 7; `T(` not yet used, light check in about 3 sessions
- Operators include the character under the cursor (`dt)` in session 6, `c$` in session 7): session 8 or 9, with `C` / `D`
- Ending a change with Esc: right in sessions 6 and 7, omitted once in session 8; keep watching
- `ct,`: right in session 6, confirm in 2-3 sessions. `dt)` when the cursor sits on a character to keep (`l` first): missed in sessions 6 and 8, repeat in session 9 or 10 with a different operator, e.g. `ct`; `D` / `C` as the short forms of `d$` / `c$`
- `n` / `.` with skips: exact in sessions 5, 6 and 7; treat as mastered
- `cgn`: session 10 (listen for: `cgn`, not `ci.`)
- `dgn`: recalled in session 9. `df` + character: missed in sessions 8, 9 and 10 (`da_`, nothing, `dap`): the learner reaches for a text object. Teach f and t side by side, then repeat in session 11 or 12 as a contrast item (`df.` vs `dt.` vs `daw`)
- `/` and the match under the cursor: the search starts after the cursor (session 9); repeat in 2-3 sessions
- Esc after a change: omitted again in session 9
- Text objects: `aw`, `i(`, `a(`, `ap` right in session 9; `it` / `at` in 2-3 sessions (listen for: `t`, not `b`); light check of `ap` in about 4
- Copy and paste (new in session 10): in 2 sessions, replace two words by a copied one (listen for: `yiw` not `yw`, and `P` or `<C-r>0` for the second)
- `cgn`: not used in session 10 (`ct_` served instead); repeat in session 11 or 12 where the match has no fixed end character
