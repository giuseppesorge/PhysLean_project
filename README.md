# PhysLean project — contribution workspace

Working archive for contributing to **[PhysLean / Physlib](https://github.com/HEPLean/PhysLean)**, the Lean 4
physics library ("Mathlib for physics"). Everything produced while preparing and making contributions
is saved here: the reusable skill, the research on the project's quality bar, and each contribution package.

> Personal project/archive repo — **not** a fork or mirror of PhysLean. The actual upstream PRs are made
> from a proper fork of `HEPLean/PhysLean`; this repo keeps the prep, patches, and lessons.

## Layout

| Path | What |
|---|---|
| `skill/physlean/` | The reusable **`physlean` Claude skill** — repo rules, build/lint workflow, math foundations per physics area, the quality-bar and rejected-PR lessons. Mirror of `~/.claude/skills/physlean`. |
| `research/01-issue-triage.md` | Triage of candidate "first" issues, each verified against the live code. |
| `research/02-quality-bar-of-accepted-prs.md` | What ACCEPTED PRs satisfy + how to land above the bar (rubric, PR template, verification trick). |
| `research/03-lessons-from-rejected-prs.md` | Post-mortem of REJECTED PRs → reusable do/don't lessons + pre-PR checklist. |
| `contributions/<issue>/` | One folder per contribution: the patch, the plan, and the ready-to-post PR description. |
| `tools/` | The multi-agent workflow scripts used to produce the research (triage, quality-bar, rejected-PR study). |

## Ground rules absorbed from PhysLean (`AGENTS.md` / `AI-POLICY.md` / `ReviewGuidelines.md`)
- Never `sorry` / `axiom` / `True`-padding; `lemma` not `theorem` (except well-known physics results).
- One PR = one coherent concept; tiny diffs; per-file increments (never big-bang sweeps).
- Docstrings on every `def`; numbered section headers; proofs < 50 LOC.
- The **human author is fully responsible** and certifies every line; **the human (not the AI) talks to reviewers.**
- AI assistance is disclosed with a `Co-authored-by: Claude Opus 4.8 <no-reply+claude-opus-4-8@anthropic.com>` trailer.

## Contributions status

| Issue | Task | Status |
|---|---|---|
| [#353](https://github.com/leanprover-community/physlib/issues/353) | Remove `multiGoal` warnings in `Mathematics/InnerProductSpace/Basic.lean` | ✅ verified (41→0), committed (`716c428`), pushed to fork branch `multigoal-innerproductspace-basic` — pending PR |
| #353 follow-up | DRY refactor: extract symmetric `bound` helper (`isBoundedBilinearMap_inner'`), 57→38 LOC | ✅ verified + adversarially reviewed (both PASS), committed (`7f98ac7`) on `refactor-innerproductspace-bound-symmetry` — **stacked on #353**, open after it merges |
| [#385](https://github.com/leanprover-community/physlib/issues/385) | Remove `erw`s from `Mathematics/DataStructures/Matrix/LieTrace.lean` | ✅ verified (6/6 erws → rw, full build green, linters clean), committed (`340a7b5`) on `remove-erw-lietrace` — pending push → PR |
| transitive-imports | `shake` cleanup of redundant imports | ❌ investigated & abandoned — `shake` gives false positives under the module system (removals break the build). See `contributions/abandoned-transitive-imports/`. |

Fork: `giuseppesorge/physlib` (of `leanprover-community/physlib`). See `contributions/` for patches and ready PRs.
