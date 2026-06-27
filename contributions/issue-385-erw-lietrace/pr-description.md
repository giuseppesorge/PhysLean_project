## Summary
Removes four `erw` calls in `Physlib/Mathematics/DataStructures/Matrix/LieTrace.lean` (toward #385),
replacing each with `rw`. **No statement is changed** — the edits are purely proof-internal coercion
normalizations.

## Changes
| Lemma | Fix |
|---|---|
| `det_exp_of_blockTriangular_id` | `erw [← NormedSpace.exp_sum …]` → plain `rw` (the `erw` was unnecessary) |
| `det_exp` | `erw [h_conj, trace_unitary_conj]` → `rw [h_conj, Unitary.coe_star, trace_unitary_conj]` (normalize `↑(star U)` vs `star ↑U`) |
| `det_exp` | `erw [h_conj, det_exp_unitary_conj]` → `rw [h_conj, Unitary.coe_star, det_exp_unitary_conj]` (same coercion) |
| `det_exp_real` | `erw [← Complex.ofReal_exp]` → `rw [Complex.coe_algebraMap, ← Complex.ofReal_exp]`; drops a now-redundant `simp_all only [...]` |

## Scope
- **Zero statement changes**; the two public theorems (`det_exp`, `det_exp_real`) and all helpers keep identical signatures. Diff is `+4 / −6`, one file.
- The bridging lemmas used are the canonical `@[simp, norm_cast]` ones: `Unitary.coe_star`, `Complex.coe_algebraMap`.

## Deliberately left (separate follow-up)
The file still has two `erw`s in `exp_map_algebraMap`. Removing them cleanly would require specializing the
private helper `map_tsum` from `AddMonoidHom` to `RingHom` — but its proof only uses additivity, so that
would weaken a general helper just to dodge a coercion. I'd rather leave those two for a dedicated
follow-up than regress the helper here. (Happy to do that follow-up if you'd like.)

## Verification (Lean v4.31.0)
- `lake build Physlib.Mathematics.DataStructures.Matrix.LieTrace` succeeds; 0 errors.
- `lake env lean -Dlinter.style.multiGoal=true -Dlinter.style.longLine=true …` → 0 warnings.
- No `sorry`/`admit`; no trailing whitespace.

Toward #385.
