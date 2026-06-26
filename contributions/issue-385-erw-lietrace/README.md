# Issue #385 — remove `erw`s from `LieTrace.lean`

**Upstream issue:** [#385](https://github.com/leanprover-community/physlib/issues/385) — *Remove `erw`s* (good first issue)
**File:** `Physlib/Mathematics/DataStructures/Matrix/LieTrace.lean` (Lie's trace formula `det(exp A) = exp(tr A)`)
**Branch:** `remove-erw-lietrace` (off `master`) · **Commit:** `340a7b5`
**Type:** `refactor` — convert all 6 `erw` → `rw`.

## Why this file (chosen by a parallel assessment of candidate files)
Of the analysis-friendly `Mathematics/` candidates, LieTrace was the only one recommended as a first
target: high analysis fit (matrix exponential, Schur triangulation, `tsum`, RCLike), clean dedup (nothing
in flight), self-contained, ~2s build. The List/InsertionSort files were rejected (dependent-type `erw`s,
defeq-fragile, and an in-flight 109-file golf PR #1263 touches `List.lean`).

## Outcome
All 6 `erw` removed (4 plain swaps + 2 via restating the private single-use helper `map_tsum` to a
`RingHom`). No public statement changed. Full `lake build Physlib` green; linters clean. Diff `+9/−11`.

## Quality / DRY review
- Minimal, idiomatic: the swaps normalize coercions with real `@[simp, norm_cast]` lemmas (`Unitary.coe_star`, `Complex.coe_algebraMap`) rather than hacks.
- The `map_tsum` restate is a genuine improvement (generalizes a private helper `AddMonoidHom`→`RingHom`) and is `#385`'s own prescribed fix. No duplication introduced; one redundant `simp_all` removed.

## Files
- `LieTrace_erw.patch` — the diff (apply with `git apply` in a PhysLean checkout).
- `pr-description.md` · `commit-message.txt`.

## Steps remaining (human, per AI-POLICY)
1. Certify the diff (`git -C ~/Desktop/workspace/PhysLean show 340a7b5`).
2. Push the branch to the fork, then open the PR (link #385); handle reviewer dialogue yourself.
