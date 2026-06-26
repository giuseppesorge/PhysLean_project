# Follow-up — DRY refactor of `isBoundedBilinearMap_inner'` (`bound` proof)

**Branch:** `refactor-bound-symmetry` (off `master`, rebased after #353 merged) · **Commit:** `b638ec7`.
**File:** `Physlib/Mathematics/InnerProductSpace/Basic.lean`
**Type:** `refactor` — deduplicate the `bound` proof. **Stacked on [#353](https://github.com/leanprover-community/physlib/issues/353).**

## What it does
The `bound` proof of `isBoundedBilinearMap_inner'` had two `have` blocks (`h1` for `x`, `h2` for `y`) that
were identical up to the `x ↔ y` symmetry (~13 duplicated lines). This:
1. extracts a single local helper `have key (z : E) : |‖z‖₂| ≤ √ d * ‖z‖` and uses `key x` / `key y`;
2. discharges the remaining positivity side goals with `positivity` (removing the last x/y asymmetry).

No lemma statement is changed. Proof **57 → 38 LOC** (now under the AGENTS.md 50-LOC guideline).

## Verification (Lean v4.31.0)
| Gate | Result |
|---|---|
| compile errors | 0 |
| `linter.style.multiGoal` | 0 |
| `linter.style.longLine` | 0 |
| `lake build Physlib.Mathematics.InnerProductSpace.Basic` | success |
| diff vs #353 branch | +6 / −25 |

## Adversarial review (2 independent lenses) — both **PASS, above bar**
- **Behavior-equivalence:** no semantic difference found. `key x`/`key y` reconstruct types character-identical to the old `h1`/`h2`; downstream `mul_le_mul_of_nonneg h1 h2` depends only on those types and the goal; `(h z)` valid for generic `z` exactly as `(h x)`/`(h y)`; shared `simp_all` at the same point; proof-irrelevance makes the application term interchangeable.
- **Quality/idiom:** the AGENTS.md-endorsed "general-then-specialize" abstraction; local `have` is correct (closes over proof-local `d`/`h`, not reusable API); `lemma` not `theorem`; tiny single-concept diff. The `positivity` tweaks and binder form (`have key (z : E)`) were applied per the review to make it "clearly tight."

## Sequencing — resolved
#353 (PR #1289) is **MERGED** (2026-06-26). This branch was rebased onto the updated `master`, so it is now
**independent and ready to open** — the PR shows only the `+6/−25` refactor. (Per the rejected-PR lessons,
we deliberately waited for #353 to merge rather than opening a blocked/stacked PR.)

## Files
- `refactor_bound_symmetry.patch` — the isolated refactor diff (vs the #353 branch).
- `pr-description.md` · `commit-message.txt`.
