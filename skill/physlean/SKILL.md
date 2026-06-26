---
name: physlean
description: "Use when contributing to PhysLean / Physlib — the Lean 4 physics library (repo HEPLean/PhysLean) — i.e. formalizing or reviewing physics in Lean 4 across classical mechanics, electromagnetism, QFT, quantum mechanics, quantum information, relativity, thermodynamics, fluid dynamics, etc. Covers the project's HARD contribution rules (AGENTS.md / AI-POLICY.md / ReviewGuidelines.md), repo layout, the lake build/lint workflow, the PhyslibAlpha lower-review sandbox, and which mathlib foundations underpin each physics area. Do NOT use for general non-PhysLean Lean/mathlib work (use the lean4 skill) or for other theorem provers."
---

# Contributing to PhysLean (Physlib)

PhysLean is "Mathlib for physics": a Lean 4 library digitalising physics results. Repo `HEPLean/PhysLean`; the library was renamed **PhysLean → Physlib**, so source lives under `Physlib/`, `QuantumInfo/`, and `PhyslibAlpha/` (there is **no** `PhysLean/` source dir). Namespaces are `Physlib.*`. Toolchain pinned at `leanprover/lean4:v4.31.0` (see `lean-toolchain`).

Local clone for this user: `/Users/gsorge/Desktop/workspace/PhysLean`.

## Read these first (the contract)
The project enforces an explicit AI-contribution policy. Re-read on each significant task:
- `AI-POLICY.md` — human-facing contract.
- `AGENTS.md` — agent rules (content + structure).
- `docs/ReviewGuidelines.md` — what reviewers look for.
PRs that violate these get **closed without comment** after triage. Repeated violations → ban.

## Hard rules (never break)
- **Never** use `sorry`, `axiom`, structure fields/lemmas returning `True`, or `∃ …, True` padding.
- Never assume the conclusion via a scope-level hypothesis.
- Use `lemma`, not `theorem`, unless the result is well known in the physics literature.
- Every `def` has a docstring; important lemmas too.
- No trailing whitespace; hypotheses packed compactly, newlines only when needed.
- Don't restate trivial Mathlib/Physlib rewrites unless they add genuine physics context.
- Put results in the **correct existing file**; don't create new files without good reason. A general math lemma needed for physics goes in the relevant `Mathematics/...` / `Space.Derivatives.Basic`-type file, not the physics file.
- Module docstrings & sections follow the numbered template: `## i. Overview`, `## ii. Key results`, `## iii. Table of contents`, then `# A. …`, `## A.1. …`. Canonical example: `Physlib/ClassicalMechanics/HarmonicOscillator/Basic.lean` (137/473 Physlib files already use it).

## Proof structure
- Proofs should be **< 50 LOC**. Split longer ones — **extract by meaning** (independently-true sub-facts: side-goals of measurability/continuity/differentiability, algebraic identities, general-then-specialize) or **extract by structure** (rcases branches, induction base/step, long `calc`, symmetry/duality). Surface a split recommendation when these conditions are met. If a long proof genuinely can't be split, comment it.

## Human-in-the-loop (AI policy)
- The **human author is fully responsible** for every line and must certify each statement means what it claims — a clean build only proves what was written, not that it's what was meant.
- **All communication with reviewers must be done by the human, not the AI.** I draft; the user posts. The user verifies any AI-applied review feedback before re-requesting review.
- The user must **verify bibliographic references** themselves (existence, accuracy, page numbers) — never delegate this.

## Build & lint workflow
```bash
cd /Users/gsorge/Desktop/workspace/PhysLean
lake exe cache get                       # mathlib oleans (already fetched: ~8.5k files, .lake ~7.2G)
lake build Physlib.<Module.Path>         # build one module (fast); or `lake build` for all (slow)
lake exe lint_all                        # project linters — must pass
git add -A && git commit ...             # commit BEFORE the style linter (it reads committed state)
./scripts/lint-style.sh                  # style linter
```
New physics terms that trip the spell-checker → `scripts/MetaPrograms/spellingWords.txt`.
Anything depending on `sorry`/`Lean.ofReduceBool` must be tagged `@[sorryful]` / `@[pseudo]`.

### Editing a `PhyslibAlpha/` file (lower-review sandbox), also run:
```bash
lake exe runPhyslibAlphaLinters
./scripts/PhyslibAlpha/alphaFileImports.py
./scripts/PhyslibAlpha/noAlphaImports.py
./scripts/PhyslibAlpha/alphaPythonLinters.sh
```
Make sure new files are imported (kept sorted) into `Physlib.lean` / `PhyslibAlpha.lean`.

## PRs & commits
- One PR = **one coherent concept** (+ minimal API to state/prove it). Keep it small: <50 lines = easy, <100 = average, 100–200 = large (try to split), 200+ = split it.
- Tag the PR with the right `t-subject`; `draft`/`awaiting-author` PRs aren't reviewed. Expect ~50% of the work to happen *after* opening the PR — normal.
- Atomic commits; commit titles describe the lemmas/defs added/changed.
- Commit trailer for AI-produced commits:
  `Co-authored-by: Claude Opus 4.8 <no-reply+claude-opus-4-8@anthropic.com>`
- If writing the PR description: list every def/lemma added/removed with its file + a one-line explanation, give a reviewer reading-order map, keep it concise.
- PR-review attention nudge channel (human posts): Zulip `#479953-Physlib > PR reviews`.

## Before opening a PR — READ THESE (derived from real merged/rejected PRs)
- `references/quality-bar.md` — what ACCEPTED PRs satisfy + how to land **above** the bar (PR/commit/body template, the `·`-bullet multiGoal idiom, the verification-up-front trick that saves a review round, AI-disclosure norms). Sole reviewer/merger: **jstoobysmith**.
- `references/lessons.md` — failure modes from REJECTED PRs (big-bang sweeps, duplicate collisions, stub docstrings, autonomous-agent PRs, tracker churn) + a pre-PR checklist. **Always dedup-check the tracker and verify in the live files first** — a closed PR proves nothing landed.
- Golden rules: one file / one coherent concept; tiny diffs; never flip the global `lakefile.toml` linter flag (enable locally per file); state the exact before/after warning counts + commands in the body; **the human posts the PR and handles all reviewer dialogue**.

## Domain knowledge — on demand
PhysLean's physics is encoded as Mathlib + the library itself; there is **no installable "physics skill."** For the math foundations behind each physics area (which mathlib namespaces/results to reach for), see `references/math-foundations.md`. Add a per-area reference file the first time we work in a new area, rather than pre-writing all of them. Use the `lean4` skill (`lean4:learn`, leansearch/loogle) to locate mathlib lemmas.

## Useful repo docs
- `docs/QI_DOC.md` — QuantumInfo conventions (states, channels, entropy, fidelity…).
- `docs/CuratedNotes/` — rendered notes (HarmonicOscillator, HiggsPotential, Tensors, WickTheorem).
- `docs/references.bib` — bibliography.
