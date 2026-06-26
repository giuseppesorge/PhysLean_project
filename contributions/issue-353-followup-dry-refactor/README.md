# Follow-up — DRY refactor of `isBoundedBilinearMap_inner'` (`bound` proof)

**Branch:** `refactor-innerproductspace-bound-symmetry` (built on top of the #353 branch `multigoal-innerproductspace-basic`).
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

## ⚠️ Sequencing (important — from the rejected-PR lessons)
This PR is **stacked on #353** (it edits the same proof #353 reformats). Per the lessons (*"don't open a PR
blocked on another; wait for the dependency to merge, then submit on top"*):
- **Recommended:** open this **after #353 merges** — then rebase onto `master` so the PR shows only `+6/−25`.
- Alternatively open now as a **draft** clearly marked *"stacked on #353"*.
- The branch is pushed as a backup either way.

## Files
- `refactor_bound_symmetry.patch` — the isolated refactor diff (vs the #353 branch).
- `pr-description.md` · `commit-message.txt`.
