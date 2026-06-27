# Issue #385 (2nd file) — remove `erw`s from `HasVarAdjDeriv.lean`

**Upstream issue:** [#385](https://github.com/leanprover-community/physlib/issues/385) — *Remove `erw`s*
**File:** `Physlib/Mathematics/VariationalCalculus/HasVarAdjDeriv.lean` (variational adjoint derivative calculus)
**Branch:** `remove-erw-hasvaradjderiv` (off `master`) · **Commit:** `629516a`
**Type:** `refactor` — 2 clean `erw` → `rw` swaps.

## Process (gate applied: audit BEFORE opening)
This was the first contribution made under the adopted rule "**run the adversarial quality/DRY audit before
opening the PR**". Flow: assess → implement 2 swaps → compiler-verify → **pre-PR adversarial audit (2 lenses,
both PASS)** → prepare PR. The audit independently reproduced that the 2 left-out `erw`s genuinely can't be
removed cleanly (named-helper API change / conv cascade-break), confirming the conservative scope.

## Outcome
2 `erw` → `rw` (zero statement change), build + linters green, diff `+2/−2`. 2 `erw`s deliberately left
(see `pr-description.md`).

## Files
- `HasVarAdjDeriv_erw.patch` · `pr-description.md` · `commit-message.txt`.
