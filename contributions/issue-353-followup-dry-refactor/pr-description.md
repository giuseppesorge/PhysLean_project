## Summary
Deduplicates the `bound` proof of `isBoundedBilinearMap_inner'` in
`Physlib/Mathematics/InnerProductSpace/Basic.lean`. Its two `have` blocks (`h1` for `x`, `h2` for `y`)
were identical up to the `x ↔ y` symmetry, so they are replaced by a single local helper
`key (z : E) : |‖z‖₂| ≤ √ d * ‖z‖` instantiated at `x` and `y`. No lemma statement is changed.

> Stacked on #353 (which clears the `multiGoal` warnings in this file). Best reviewed/merged after #353.

## Changes
| What | Detail |
|---|---|
| extract helper | `have key (z : E) : |‖z‖₂| ≤ √ d * ‖z‖` replaces the duplicated `h1`/`h2` blocks; then `h1 := key x`, `h2 := key y` |
| simplify side goals | the trailing nonnegativity goals are closed with `positivity` (removing the residual x/y asymmetry) |

## Effect
- Removes ~13 lines of verbatim x↔y duplication (the AGENTS.md "symmetry / general-then-specialize" extraction).
- `bound` proof **57 → 38 LOC** — now under the 50-LOC guideline.

## Scope — what is NOT changed
- No lemma statement, binder, type, or definition is changed; the proved theorem is identical.
- A local `have` (not a named lemma) is used deliberately: `key` closes over the proof-local `d` and `h`
  from `hE.inner_top_equiv_norm`, so it is proof plumbing, not reusable API.

## Verification
- `lake env lean -Dlinter.style.multiGoal=true -Dlinter.style.longLine=true …` → 0 warnings.
- `lake build Physlib.Mathematics.InnerProductSpace.Basic` succeeds; 0 errors.
- No `sorry`/`admit`; no trailing whitespace; diff is `+6 / −25`.

Follow-up to #353.
