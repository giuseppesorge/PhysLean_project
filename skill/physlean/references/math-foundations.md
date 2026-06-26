# PhysLean physics areas → Mathlib foundations

Which Mathlib (and Physlib-internal) machinery underpins each physics area. Use this to know
*where to search* before proving. Search with `lean4:learn` / leansearch / loogle. Grow this file
with concrete lemma names as we discover them.

| Physlib area | Core Mathlib foundations | Notes / Physlib-internal |
|---|---|---|
| `ClassicalMechanics` | `fderiv`/`deriv`, `Mathlib.Analysis.Calculus.*`, variational calculus | Euler–Lagrange, Hamiltonian; `Physlib/Mathematics/VariationalCalculus/*`. HarmonicOscillator is the canonical worked example. |
| `ClassicalFieldTheory/Local` | jets, `fderiv`, integration by parts, `MeasureTheory` | First variation / Euler–Lagrange of a Lagrangian density (much of this lives in `PhyslibAlpha`). |
| `Electromagnetism` | vector calculus: `Space.curl`/`div`/`grad` (component-wise), distributions (`Mathlib...Distribution`) | Maxwell eqs in `ThreeDimension/MaxwellEquations.lean`; distributional fields in `Electromagnetism/Distributional/*`. |
| `QuantumMechanics` | `InnerProductSpace`/Hilbert (`L²`), Schwartz space, self-adjoint & unbounded operators, spectral theorem | `OneDimension/HarmonicOscillator/*` (TISE, eigenfns via Hermite), `DDimensions/Operators/SpectralTheory/*`, Hydrogen. **Analysis-heavy — best fit for an analyst.** |
| `QuantumInfo` | Hermitian matrices, Loewner order, continuous functional calculus, `Matrix`, Kronecker product | States (bra/ket, `MState`), quantum channels, entropy, fidelity. See `docs/QI_DOC.md`. |
| `Relativity` | `Matrix`, bilinear/quadratic forms, group theory, `Equiv.Perm.sign` | Lorentz group/algebra, Minkowski metric, **bespoke tensor-tree DSL** (`{...}ᵀ`, `permT`/`contrT`/`prodT`, `complexLorentzTensor`, Fermion/Weyl). DSL-heavy — steep for newcomers. |
| `Particles` / `QFT` | linear algebra, Lie groups (`SU(3)×SU(2)×U(1)`), `Matrix` | Standard Model gauge group, anomaly cancellation (`QFT/QED/AnomalyCancellation/*`), Feynman/Wick. |
| `SpaceAndTime` | `fderiv`/`mfderiv`, `ContinuousLinearEquiv`, `AddTorsor`, manifolds | `Space`, `Time`, `SpaceTime`, `TimeAndSpace`; derivatives bridge Space↔SpaceTime. |
| `Thermodynamics` / `StatisticalMechanics` | measure/integration, `ENNReal`, convexity | Ensembles, temperature/pressure, partition functions. |
| `FluidDynamics` / `Optics` / `CondensedMatter` / `Cosmology` / `StringTheory` | PDE-flavored analysis, geometry | Smaller subtrees. |

## Heuristics
- A general math lemma (an inequality, a measurability/continuity/differentiability fact, an
  algebraic identity) does **not** belong in a physics file — put it under `Physlib/Mathematics/...`
  or the relevant `*.Derivatives.Basic` and specialize in the physics file.
- The most analyst-friendly corners: `QuantumMechanics` (Hilbert/spectral), `ClassicalMechanics` /
  `ClassicalFieldTheory` (calculus of variations), `SpaceAndTime` derivatives,
  `Physlib/Mathematics/*`. The least: the `Relativity` tensor-tree DSL and SM/particle physics.
