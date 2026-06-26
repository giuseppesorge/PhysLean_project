# Investigated & abandoned — transitive-import cleanup (`shake`)

**Date:** 2026-06-26. **Outcome:** ❌ not viable — do not pursue.

## What was tried
`lake exe lint_all` step 7 (the `shake` import-shaking tool) reports many files with *"transitive imports
(please remove them)"* across the library. The plan was a small, scoped first PR removing the redundant
imports in `SpaceAndTime/Space/`.

## Why it was abandoned
**`shake`'s suggestions are false positives in this codebase.** PhysLean uses the new Lean module system
(`module` + `public import`), which `shake`'s olean-based analysis does not track correctly. Every removal
tested broke the build because the flagged imports are genuinely used:

| File | shake said remove | Build broke with |
|---|---|---|
| `SpaceAndTime/Space/Module.lean` | `Mathlib…Measure.Haar.InnerProductSpace` | `Unknown constant LinearIsometryEquiv.measurePreserving` |
| `SpaceAndTime/Space/Derivatives/Basic.lean` | `Mathlib…Calculus.FDeriv.Symmetric` | `Unknown identifier IsSymmSndFDerivAt.eq` |
| `SpaceAndTime/Space/DistOfFunction.lean` | `Mathlib…SpecificCodomains.WithLp` | `Unknown identifier MeasureTheory.eval_integral_piLp` |

Each was reverted; `master` is clean and green.

## Lesson
Don't open import-removal PRs from `shake` output here — it's advisory noise under the module system.
A genuine fix would mean fixing `shake` or curating `scripts/physlibNoShake.json` (maintainer coordination),
not a quick cleanup PR. **Always `lake build` after any import edit.** (Recorded in the `physlean` skill's
`references/lessons.md`.)
