# Issue #353 — remove `multiGoal` warnings in `InnerProductSpace/Basic.lean`

**Upstream issue:** [HEPLean/PhysLean#353](https://github.com/HEPLean/PhysLean/issues/353) — *Multigoal linter*
**File:** `Physlib/Mathematics/InnerProductSpace/Basic.lean`
**Type:** proof-formatting cleanup (no statement/definition/proof logic changed)
**Precedent:** [#1277](https://github.com/HEPLean/PhysLean/pull/1277) (`remove multiGoal warnings in CrossProduct`)

## What the change does
The `linter.style.multiGoal` linter flags tactics that run while more than one goal is open without
focusing. The fix adds `·` focus bullets so each post-split goal is handled in its own block. **No tactic
is added or removed; no lemma statement, binder, type, definition, or docstring is touched.** Bullets follow
the same order as the existing sequential tactics (which already consume goals in that order), so the proofs
are semantically identical — confirmed by the compiler.

All warnings lived in two declarations:
| Lemma | Warnings | Where |
|---|---|---|
| `inner_sum'` | 5 | the goals opened by `convert` |
| `isBoundedBilinearMap_inner'` | 36 | the `bound := by` field |

## Verification (on current master, Lean v4.31.0)
| Gate | Result |
|---|---|
| `lake env lean -Dlinter.style.multiGoal=true …` | **41 warnings before → 0 after** |
| `lake env lean -Dlinter.style.longLine=true …` | 0 (no line > 100 chars introduced) |
| compile errors | 0 |
| trailing whitespace (`git diff --check`) | clean |
| `lake build Physlib.Mathematics.InnerProductSpace.Basic` | success (2408 jobs) |
| diff size | 1 file, +57 / −57 |

> Note: the dashboard/issue references **37** warnings; the live count on current master is **41**
> (a Mathlib-bump artifact). The target is simply *zero* warnings.

## Deliberately OUT of scope (separate PRs)
- The lone `erw` at line 316 in `inner_self_eq_zero'` → belongs to the `erw`-removal effort ([#385](https://github.com/HEPLean/PhysLean/issues/385)).
- The pre-existing missing `## A.` section header.

## Files here
- `InnerProductSpace_Basic.patch` — the verified diff (apply with `git apply` inside a PhysLean checkout).
- `pr-description.md` — ready-to-post PR description.
- `commit-message.txt` — commit message with the required trailer.

## Remaining steps (human-driven, per AI-POLICY)
1. Review/certify the diff (you own every line).
2. Run the project gates on a fresh checkout: `lake exe lint_all`, `lake exe runPhyslibLinters`, then commit, then `./scripts/lint-style.sh`.
3. Dedup-check the tracker once more, push the branch to your PhysLean fork, open the PR (link #353), do **not** self-apply `ready-to-merge`.
4. Handle all reviewer dialogue yourself.
