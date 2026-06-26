## Summary
Clears all `linter.style.multiGoal` warnings in `Physlib/Mathematics/InnerProductSpace/Basic.lean` by
focusing post-split goals with `·` bullets. Pure proof-formatting change — no statement, definition,
docstring, or proof logic is altered. Toward #353.

## Changes
All warnings live in two proofs; only their tactic blocks are reformatted (one `·` per open goal):

| Lemma | Change |
|---|---|
| `inner_sum'` | focus the goals opened by `convert` with `·` bullets (5 warnings) |
| `isBoundedBilinearMap_inner'` | bullet the `trans` / `congr` / side-goal structure of the `bound` field (36 warnings) |

## Scope — what is NOT changed
- No lemma statement, binder, type, definition, or docstring is touched; no tactic is added or removed — only `·` focusing bullets and indentation.
- The global `lakefile.toml` linter flag is **not** flipped — the linter is enabled locally per file (the file-by-file approach for #353).
- Deliberately left for separate PRs: the lone `erw` at line 316 in `inner_self_eq_zero'` (an `erw`-removal / #385 concern) and the file's pre-existing missing `## A.` section header.

## Verification
- `lake env lean -Dlinter.style.multiGoal=true Physlib/Mathematics/InnerProductSpace/Basic.lean` → **41 warnings on master, 0 after** (equivalently `set_option linter.style.multiGoal true` at the top of the file).
- `lake build Physlib.Mathematics.InnerProductSpace.Basic` succeeds, no new errors/warnings.
- `lake env lean -Dlinter.style.longLine=true …` clean (no line > 100 chars introduced); `git diff --check` clean (no trailing whitespace).
- No `sorry`/`admit` introduced.

## Note for the reviewer
The `bound` proof of `isBoundedBilinearMap_inner'` is ~57 LOC (over the AGENTS.md 50-LOC guideline). Its
two `have` blocks (`h1` for `x`, `h2` for `y`) are identical up to the `x ↔ y` symmetry, so they could be
factored into a single helper `∀ z : E, |‖z‖₂| ≤ √ d * ‖z‖` (then `h1 := key x`, `h2 := key y`) — which
would also bring the proof under 50 LOC. I kept this PR strictly formatting-only to mirror #1277 (no logic
change / no statement change), and am happy to follow up with a scoped `refactor` PR doing that extraction
if you'd like.

Toward #353.
