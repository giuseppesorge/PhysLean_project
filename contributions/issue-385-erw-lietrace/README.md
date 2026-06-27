# Issue #385 — remove `erw`s from `LieTrace.lean`

**Upstream issue:** [#385](https://github.com/leanprover-community/physlib/issues/385) — *Remove `erw`s* (good first issue)
**File:** `Physlib/Mathematics/DataStructures/Matrix/LieTrace.lean` (Lie's trace formula `det(exp A) = exp(tr A)`)
**Branch:** `remove-erw-lietrace` (off `master`) · **PR:** [#1296](https://github.com/leanprover-community/physlib/pull/1296)
**Type:** `refactor` — convert the clean `erw` → `rw`.

## Outcome (final, "purest" scope)
Removes **4 of the 6** `erw`s via plain `rw` swaps, with **zero statement changes** — pure coercion
normalization (`Unitary.coe_star`, `Complex.coe_algebraMap`). Build + linters green. Diff `+4/−6`.

The other **2** `erw`s (in `exp_map_algebraMap`) are deliberately left: removing them would require
specializing the private helper `map_tsum` (`AddMonoidHom`→`RingHom`) even though its proof only uses
additivity — a generality regression to dodge a coercion. Left for a dedicated follow-up.

> Earlier this PR also did the `map_tsum` restate (removing all 6). A pre-review adversarial quality/DRY
> audit flagged the helper specialization as a likely reviewer concern, so we scoped the PR down to the
> 4 zero-statement-change swaps. (Lesson adopted: run the quality/DRY audit BEFORE opening.)

## Why this file
Chosen by a parallel assessment of analysis-friendly `Mathematics/` candidates: high analysis fit (matrix
exponential, Schur triangulation, `tsum`, RCLike), clean dedup, self-contained, ~2s build. List/InsertionSort
were rejected (dependent-type `erw`s, defeq-fragile, in-flight PR #1263 collision).

## Files
- `LieTrace_erw.patch` — original 6-erw diff (superseded; kept for reference).
- `pr-description.md` · `commit-message.txt` — the final 4-swap versions.
