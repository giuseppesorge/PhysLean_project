# PhysLean — Lessons from REJECTED PRs (avoid these)

Post-mortem of closed-but-not-merged PRs in `HEPLean/PhysLean`. Read before opening any PR.
Every lesson is grounded in a real rejected PR. Maintainer/sole-merger is **jstoobysmith**.

## Top failure modes (highest frequency)
1. **Big-bang mechanical changeset** touching many files → closed unreviewed as "too big". #1195 (61 files, +5153/−2273, "QuantumInfo line lengths <100"), #1146 (243 files), #603 (51 files, global linter enable). The repo only merges **per-file increments**.
2. **Duplicate collision** on the same lemma/file because the PR list wasn't checked first. `adiabatic_relation_log` drew THREE golfs (#1234/#1246/#1247); only #1246 landed.
3. **Linter-pass treated as sufficient** while shipping weak/stub docstrings. #1228 closed: *"the doc-string could be better."*
4. **Autonomous-agent / Copilot PRs**, or PRs advertised as fully AI-generated. Every Copilot PR closed unmerged (#1061 in 35s); #1195 led with *"done entirely using Claude Opus 4.8"* → closed.
5. **Tracker churn**: quick auto-PRs self-closed within 2–5 min (#1254/#1255, #1264, #1267); blocked/placeholder PRs that go stale (#1221, #1063).

## Lessons (rule · why · example)

- **Go per-file, not big-bang.** Split linter/format/multiGoal cleanups into small per-file PRs (remove ONE line from `scripts/LinterExemption.txt` at a time when relevant). Big mechanical sweeps are unreviewable. — #1195 self-closed *"will hopefully be made in a more bitesize approach"*, then redone as merged per-file PRs #1224/#1225/#1228/#1240.

- **Search open AND recently-closed PRs for the exact lemma/file name first.** Duplicate collisions are the #1 closure reason; maintainers added *"check the current PR list first"* to their bot prompts. — #1234/#1246/#1247.

- **De-duplication, not terseness, picks the winner.** Among equivalent versions the kept one wins by who-got-there / which the maintainer left open, not the shortest diff. The tersest (#1247, 6 lines) was dropped; #1246 (11 lines) merged.

- **Passing the linter is the floor; docstrings must be genuinely descriptive** — not stubs that just silence `docBlame`/`ERR_MOD`. — #1228 closed despite green checks.

- **Never submit autonomous-agent PRs; don't advertise heavy AI authoring.** Keep AI-assisted PRs small and human-curated; add a `Co-authored-by` trailer but don't frame the body as agent-generated. — Copilot set #1061/#1049/#1047/#981/#980/#827/#712 all closed; #1195 body's "entirely AI" framing.

- **Don't flood the tracker with re-rolled auto-PRs.** Generate variants locally, pick the single best, open ONE PR you will see through. — #1254 (re-rolled into #1255, then abandoned), #1264, #1267 self-closed within minutes.

- **Approval + `ready-to-merge` ≠ merge.** Don't build dependent work on an unmerged (even approved) PR. — #1266 was approved and labeled ready-to-merge, then closed by mutual agreement to regenerate.

- **Don't open PRs blocked-on another PR, or scaffold/placeholder PRs.** Open only what can stand and merge on its own. — #1221 (*"waiting for #1213"*) closed, replaced by tiny #1253; #1063 (*"waiting for #1062"*) went stale.

- **If a reviewer offers a lighter/better approach, pivot — don't self-close.** — #1146 (author self-closed instead of mirroring the Mathlib name as suggested); #1149 superseded by #1187 which adopted the reviewer's human-vs-agent doc split.

- **Route exploratory / large foundational work to `PhyslibAlpha`** (lighter, faster review). Reserve strict main-Physlib PRs for focused settled changes. — #1140 redirected to PhyslibAlpha, where #1189 merged.

- **One PR = one coherent concept.** Cohesion is the criterion, not line count. Don't bundle unrelated fixes. — merged #1187: *"A pull request should add a single coherent concept. Cohesion is the governing criterion, not line count."*

- **Don't overclaim in docstrings** ("strictly larger", "cannot be described otherwise"). State scope precisely. — #1063 reviewer rejected *"the framework is strictly larger"* as too strong.

- **A PR existing proves nothing landed.** Self-closes here carry no closing comment → verify in the live `.lean`/`.yaml` files before claiming a lemma is "already golfed/cleaned" or building on it. — Fin.lean still has the 69-line case-bash (#1255 abandoned); InsertIdx.lean still requires `h : n < m` (#1264 abandoned); Canonical/MicroCanonical API-maps absent (#1266/#1267).

- **`shake` / transitive-import suggestions are FALSE POSITIVES here — build-verify before trusting.** PhysLean uses the new Lean module system (`module` + `public import`), which confuses `lake exe shake` (lint_all step 7). It flags imports as *"transitive imports (please remove them)"* across dozens of files, but removing them **breaks the build** — the symbols genuinely come from those imports. Verified 2026-06-26: removing `Mathlib…Measure.Haar.InnerProductSpace` from `SpaceAndTime/Space/Module.lean` → `Unknown constant LinearIsometryEquiv.measurePreserving`; `…Calculus.FDeriv.Symmetric` from `Space/Derivatives/Basic.lean` → `Unknown identifier IsSymmSndFDerivAt.eq`; `…SpecificCodomains.WithLp` from `Space/DistOfFunction.lean` → `Unknown identifier MeasureTheory.eval_integral_piLp`. **Do NOT open import-removal PRs from shake output** — it is advisory noise here; a real fix would mean fixing shake or curating `scripts/physlibNoShake.json`, which needs maintainer coordination. Always `lake build` after any import edit.

## Pre-PR checklist (avoid these rejections)
- [ ] Grep tracker (open **and** recently-closed) for the exact lemma/file → abort or coordinate if in flight.
- [ ] Confirm not already done: grep the live files; a closed PR ≠ landed.
- [ ] Scope to ONE file / single concept; no bundled unrelated fixes.
- [ ] If touching `LinterExemption.txt`, remove exactly the one matching line.
- [ ] Real, descriptive docstrings — not linter-silencing stubs.
- [ ] In a "cleanup" PR change **no** statements, signatures, or proof meaning.
- [ ] Run `lake build`, `lake exe runPhyslibLinters`, `./scripts/lint-style.sh` (after committing); paste the results in the PR.
- [ ] Keep AI use human-curated + small; no autonomous-agent/Copilot PR; no "entirely AI" framing; add the `Co-authored-by: Claude Opus 4.8 <no-reply+claude-opus-4-8@anthropic.com>` trailer.
- [ ] No PR blocked on another / no placeholder; wait for the dependency to merge.
- [ ] Pick one best version; open ONE PR you'll see through (no open-then-re-roll).
- [ ] Exploratory/large/foundational → `PhyslibAlpha`.
- [ ] Don't overclaim in docstrings; state scope precisely.
- [ ] If `awaiting-author` appears, fix and comment `-awaiting-author`; **the human posts and handles all reviewer dialogue.**
