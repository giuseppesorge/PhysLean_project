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
| #353 follow-up | DRY refactor: extract symmetric `bound` helper (`isBoundedBilinearMap_inner'`), 57→38 LOC | ✅ verified + adversarially reviewed; rebased onto merged master, committed (`b638ec7`) on `refactor-bound-symmetry` — **ready to open** (no longer blocked) |
| [#385](https://github.com/leanprover-community/physlib/issues/385) | Remove `erw`s from `Mathematics/DataStructures/Matrix/LieTrace.lean` | 🟡 **PR #1296 OPEN**, scoped to **4 clean erw→rw swaps** (zero statement change) after a pre-open audit flagged the `map_tsum` restate; 2 erws left for follow-up. Pending squash + force-push update. |
| #385 (2nd file) | Remove `erw`s from `Mathematics/VariationalCalculus/HasVarAdjDeriv.lean` | ✅ 2 clean erw→rw swaps, **pre-PR audit PASS** (gate: audit before opening), committed (`629516a`) on `remove-erw-hasvaradjderiv` — pending push → PR |
| transitive-imports | `shake` cleanup of redundant imports | ❌ investigated & abandoned — `shake` gives false positives under the module system (removals break the build). See `contributions/abandoned-transitive-imports/`. |

Fork: `giuseppesorge/physlib` (of `leanprover-community/physlib`). See `contributions/` for patches and ready PRs.
