# PhysLean — Quality bar of ACCEPTED PRs (aim above it)

From a study of merged PRs in `HEPLean/PhysLean`. Sole reviewer/merger: **jstoobysmith**.
Goal: land **above** the typical accepted bar. Pair with [[lessons.md]] (rejected-PR pitfalls).

## The accepted bar (what merged PRs satisfy)
- **Scope:** one file, one coherent concept. Accepted linter/cleanup diffs are tiny (`+0/−1` … `+33/−2`). Direct precedent **#1277** = `+15/−7`, 1 file. The only multi-file enable (#603, 51 files, lakefile flag) was **closed-unmerged**. ReviewGuidelines: 200+ lines → split.
- **Title/commit:** Conventional Commits with a parenthesised scope — `type(scope): summary`. Types seen: `refactor`, `style`, `chore`, `docs`, `feat`, `auto-task`. #1277 PR title `refactor(SpaceAndTime): remove multiGoal warnings in CrossProduct`; squash commit `style(spaceandtime): focus CrossProduct goals`. Commit titles **name the lemmas/defs changed** (AGENTS.md).
- **Body:** links the tracking issue (`Toward #353.`), an explicit *"no statement/definition/proof is changed"* line, and a **Verification** block with exact commands + before/after counts.
- **Review loop:** 0–1 rounds is the norm; jstoobysmith re-runs the linter himself before approving. He applies `ready-to-merge` (preceded by `awaiting-author` if changes wanted); the author clears it by commenting `-awaiting-author`. Merge is gated on green CI. Authors do **not** self-apply `ready-to-merge`; a Mathematics-folder refactor carries **no** `t-` tag.
- **AI disclosure is normal and expected** — merged PRs carry `Co-Authored-By: Claude …` trailers. But keep it human-curated; don't overclaim (see [[lessons.md]]).

## Two PR shapes (know which you're doing)
1. **multiGoal "focus the goals"** inside Physlib (#1277 — the model for #353): enable the linter locally, replace flat sequential tactics / `all_goals` / `<;>` that leave sibling goals unfocused with **one `·` bullet per open goal**. Never flip the global `lakefile.toml` flag.
2. **LinterExemption cleanup** in QuantumInfo (#1224/#1225/#1229/#1240/#1262/#1273): remove a file from `scripts/LinterExemption.txt` and add the docstrings the linters demand. (`LinterExemption.txt` is QuantumInfo-only.)

## The #1277 lesson that saves a review round
#1277's only round was jstoobysmith asking *"How did you check the linter.style.multiGoal warning?"* → **state the verification up front**:
```
lake env lean -D linter.style.multiGoal=true <file>   # N warnings on master, 0 after
# equivalently: `set_option linter.style.multiGoal true` at the top of the file
```

## Exceed-the-bar moves (beyond what #1277 bothered with)
- **Verify the live number, not the stale dashboard one** — re-run the linter immediately before opening and cite the exact count.
- **Byte-identical statements:** add only `·` bullets + indentation; add/remove no tactic. If focusing forces an extra closer, **call it out** in the body.
- **Attestation:** `#print axioms` on touched decls shows only `propext`/`Classical.choice`/`Quot.sound` (no `sorry`/`admit`); `git diff --check` clean.
- **Run and cite every gate:** module build, multiGoal-on run (=0), `lake exe lint_all`, `lake exe runPhyslibLinters`, `./scripts/lint-style.sh` (after committing); no new >100-char lines / trailing whitespace.
- **Name what you deliberately did NOT touch** (out-of-scope `erw`, pre-existing section-header gaps) so the reviewer needn't ask.
- **Anticipate the ">50-LOC proof" ask:** if a touched proof exceeds the AGENTS.md 50-LOC guideline, keep the PR formatting-only and **offer** a scoped follow-up to extract side-lemmas — don't do it in the cleanup PR (scope creep drew the only CHANGES_REQUESTED, #1213).
- **Don't over-format:** preserve a `Mathematics/` file's existing prose docstring + lettered `## B.`/`## C.` sections; don't impose the physics `## i. Overview` numbering.

## PR title / commit / body template (linter cleanup)
```
# PR title
refactor(<Scope>): remove multiGoal warnings in <File>

# commit (atomic, one per lemma where natural)
style(<scope>): focus goals in <lemma>

<1–3 lines: what & why>. No lemma statement, binder, type, definition, or
docstring is changed; only `·` focusing bullets and indentation are added.
Builds with `set_option linter.style.multiGoal true`, zero warnings (N on master, 0 after).

Toward #<issue>.

Co-authored-by: Claude Opus 4.8 <no-reply+claude-opus-4-8@anthropic.com>
```
PR body sections: **Summary · Changes (table: lemma | file | change) · Scope — what is NOT changed · Verification (commands + counts) · Note for the reviewer (>50-LOC / follow-up offer) · Toward #N.**

## What trips extra rounds
Scope creep (only CHANGES_REQUESTED = the 13-file #1213); changing a statement during "cleanup"; typos in prose/identifiers (#1212 drew 7 inline fixes); over-verbose docstrings (#1225); duplicating an in-flight task (#1247/#1254).
