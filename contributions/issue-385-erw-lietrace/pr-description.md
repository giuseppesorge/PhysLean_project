## Summary
Removes all six `erw` calls in `Physlib/Mathematics/DataStructures/Matrix/LieTrace.lean` (toward #385),
replacing each with `rw`. No public lemma or theorem statement is changed.

## Changes
| erw | Fix |
|---|---|
| `det_exp_of_blockTriangular_id` (1) | `erw [← NormedSpace.exp_sum …]` → plain `rw` (the `erw` was unnecessary) |
| `det_exp` (2) | `erw [h_conj, trace_unitary_conj]` → `rw [h_conj, Unitary.coe_star, trace_unitary_conj]` (normalize `↑(star U)` vs `star ↑U`) |
| `det_exp` (3) | `erw [h_conj, det_exp_unitary_conj]` → `rw [h_conj, Unitary.coe_star, det_exp_unitary_conj]` (same coercion) |
| `det_exp_real` (6) | `erw [← Complex.ofReal_exp]` → `rw [Complex.coe_algebraMap, ← Complex.ofReal_exp]`; the now-redundant trailing `simp_all only [...]` is removed |
| `exp_map_algebraMap` (4,5) | removed by restating the private helper `map_tsum` over a `RingHom` (`→+*`) instead of `AddMonoidHom` (`→+`), so `Matrix.map_tsum`/`Matrix.map_pow`/`Matrix.map_smul` apply by plain `rw` |

## Scope
- **No public statement changes.** The main results (`det_exp`, `det_exp_real`, `det_exp_of_blockTriangular_id`, `trace_unitary_conj`, …) are untouched.
- The only signature change is to the **private, single-use** local helper `map_tsum` (`AddMonoidHom` → `RingHom`) — `grep` confirms it is defined and used exactly once, in `exp_map_algebraMap`. This is the change `#385` itself prescribes ("change the corresponding lemma to simp-normal form") to eliminate the last two `erw`s.

## Verification (Lean v4.31.0)
- `lake build Physlib.Mathematics.DataStructures.Matrix.LieTrace` and a full `lake build Physlib` both succeed (4322 jobs, 0 errors) — the `map_tsum` signature change breaks no downstream.
- `lake env lean -Dlinter.style.multiGoal=true -Dlinter.style.longLine=true …` → 0 warnings; `./scripts/lint-style.sh` clean; `git diff --check` clean.
- 0 `erw` remain in the file; diff is `+9 / −11`, 1 file.

## Note for the reviewer
The two `erw`s in `exp_map_algebraMap` cannot be removed without restating the private helper `map_tsum`
(a `→+` → `→+*` generalization). It is single-use and the restate is the cleanest fix, but if you'd prefer
a strictly zero-statement-change PR I'm happy to split this into the four plain `rw` swaps now and the
`map_tsum` restate as a follow-up.

Toward #385.
