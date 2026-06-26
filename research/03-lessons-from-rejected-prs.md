# Lessons from REJECTED PhysLean PRs

Post-mortem of closed-but-not-merged PRs in `HEPLean/PhysLean`, to avoid repeating mistakes.

## Top failure modes
- Big-bang mechanical/AI changeset touching many files (#1195 61 files, #1146 243 files) — closed unreviewed as 'too big'; the repo only merges per-file increments (#1224/#1225/#1228/#1240).
- Duplicate collision on the same lemma/file because the PR list wasn't checked (adiabatic_relation_log: #1234/#1246/#1247) — only one of competing equivalents ever lands.
- Treating linter-pass as sufficient while shipping weak docstrings (#1228 closed because 'the doc-string could be better').
- Autonomous-agent/Copilot PRs, or PRs advertised as fully AI-generated (#1061 closed in 35s; all Copilot PRs closed unmerged; #1195 led with 'done entirely using Claude Opus 4.8').
- Tracker churn from quick re-rolled/abandoned auto-PRs self-closed within 2-5 minutes (#1254/#1255, #1264, #1267), and blocked/placeholder PRs that go stale (#1221, #1063).

## Lessons
### Go per-file, not big-bang, for any mechanical/linter cleanup
- **Rule:** Split linter/formatting/multiGoal cleanups into small per-file PRs that remove ONE file at a time from scripts/LinterExemption.txt. Never open a single sweep touching dozens of files.
- **Why:** Large mechanical changesets are unreviewable and get self-closed with zero reviews. The repo's proven, merge-able pattern is bite-size per-file PRs.
- **Example:** #1195 (61 files, +5153/-2273, 'QuantumInfo line lengths <100') self-closed by jstoobysmith: 'Closing this, as will hopefully be made in a more bitesize approach' — then redone as per-file PRs #1224/#1225/#1228/#1240 (merged) and #1244. #1146 (243 files) died largely on size too.

### Search open AND recently-closed PRs for the exact lemma/file name first
- **Rule:** Before opening a golf/cleanup PR, grep the PR tracker for the exact lemma name or file you target. If anyone has an open or just-closed PR on it, pick a different target or coordinate.
- **Why:** Duplicate collisions on the same target are the single biggest reason these PRs get closed. The maintainers were burned enough to add 'check the current PR list first' to their bot prompts.
- **Example:** adiabatic_relation_log drew THREE competing golfs — #1234 (jstoobysmith, 9-line), #1246 (yidiq7, 11-line, MERGED), #1247 (yidiq7, 6-line) — and only #1246 landed. yidiq7: 'I also found the same issue #1247. I am adding some prompts asking Claude to check the current PR list first.'

### Passing the linter is the floor; docstrings must be genuinely descriptive
- **Rule:** When clearing docBlame/ERR_MOD or a LinterExemption line, write real, descriptive module/declaration docstrings explaining purpose — not minimal stubs that merely silence the linter.
- **Why:** Mechanically satisfying the linter is necessary but not sufficient; PhysLean closes PRs whose docstrings are judged low-quality even when all checks pass.
- **Example:** #1228 cleared docBlame/ERR_MOD and removed IsMaximalSelfAdjoint from LinterExemption.txt, yet jstoobysmith closed it: 'going to close this without merging, just because I think the doc-string could be better. I've updated the script prompt to include something about the module-docstring.'

### Never submit autonomous-agent PRs, and don't advertise heavy AI authoring
- **Rule:** Do not open Copilot/coding-agent PRs. If you use AI assistance, keep the PR small and human-curated, and don't frame the body as agent-generated.
- **Why:** Every autonomous-agent PR in this repo's history was closed unmerged (0 merged), often within seconds. Leading a PR description with 'done entirely by an AI' is a liability.
- **Example:** Copilot PR #1061 closed by jstoobysmith 35 seconds after creation, no review; the entire Copilot set #1049/#1047/#981/#980/#827/#712 closed unmerged. #1195's body led with 'This was done entirely using Claude Opus 4.8' and was closed without review.

### Don't flood the tracker with re-rolled auto-generated PRs
- **Rule:** Generate variants locally, pick your single best version, and open ONE PR you intend to see through. Don't open-then-re-roll throwaway PRs.
- **Why:** Quick auto-generated PRs that the author immediately re-rolls or abandons clutter the tracker and get self-closed within minutes with no comment — a bad first-contributor signal.
- **Example:** #1254 self-closed 4 min after open, superseded by the author's own re-roll #1255 (which was then ALSO abandoned the next day); #1264 self-closed ~2 min after open; #1267 self-closed 5 min after open as part of a regenerated batch.

### Approval and a ready-to-merge label do NOT guarantee a merge
- **Rule:** Keep PRs small and don't build dependent work on top of an unmerged PR — even an approved one — until it actually merges. Confirm the maintainer's tooling/approach is settled first.
- **Why:** When a maintainer is iterating on the generating workflow, even green PRs get discarded to be regenerated with a better prompt.
- **Example:** #1266 (CanonicalEnsemble API-map) was APPROVED ('Looks good!') and labeled ready-to-merge, then closed by mutual agreement: jstoobysmith 'are you ok if we close this PR and redo it with the new task'; doxtor6 'Sure, no problem!' The regenerated map never landed in the snapshot.

### Don't open PRs blocked-on another PR, or scaffold/placeholder PRs
- **Rule:** Open a PR only when it can stand and merge on its own. Wait for any dependency to merge, then submit a small focused change on top.
- **Why:** Blocked or placeholder PRs go stale and get closed; the clean path is a tiny refactor landed after the blocker merges.
- **Example:** #1221 ('waiting for #1213', +587/-2192, 47 files) was closed once #1213 merged and replaced by the tiny #1253 (+146/-0, 2 files). #1063 ('waiting for #1062') sat ~6 weeks after #1062 merged and was self-closed stale.

### Engage the reviewer's lighter-weight alternative instead of abandoning
- **Rule:** If a reviewer proposes a smaller/better approach, pivot to it and resubmit scoped-down — don't silently self-close.
- **Why:** Several PRs died not because the code was broken but because the author closed rather than adopting a concrete, mergeable alternative the reviewer handed them.
- **Example:** #1146: jstoobysmith proposed mirroring the Mathlib name so a version bump auto-flags removal; author Bergschaf self-closed instead of pivoting. #1149 was superseded by #1187, which adopted reviewer jfindlay's human-vs-agent doc split (AI-POLICY.md vs AGENTS.md).

### Put exploratory or large foundational work in the PhyslibAlpha sandbox
- **Rule:** Route speculative, coordinate-first, or multi-PR foundational stacks to PhyslibAlpha (lighter/faster review). Reserve strict main-Physlib PRs for focused, settled changes like a linter cleanup.
- **Why:** Main Physlib review is strict and slow; large exploratory stacks stall there and duplicate in-flight work.
- **Example:** #1140 (CFT coordinate stack) was redirected by jstoobysmith ('welcome to develop this in the new PhyslibAlpha'); the sandbox version #1189 MERGED while the author closed #1140 'to avoid keeping two parallel reviews.'

### Scope each PR to a single coherent concept
- **Rule:** One PR = one cohesive idea. Don't bundle unrelated fixes; cohesion is the criterion, not line count.
- **Why:** This is the maintainers' explicit merged guidance, and bundled/unfocused PRs are harder to review and more likely to stall.
- **Example:** Merged #1187 (jfindlay) states: 'A pull request should add a single coherent concept. Cohesion is the governing criterion, not line count.' A focused multiGoal-linter cleanup fits this; resist adding unrelated golf or doc edits.

### Don't overclaim in docstrings/module docs
- **Rule:** State scope precisely; don't write claims that foreclose other valid formulations.
- **Why:** Over-strong framing draws review pushback and stalls otherwise-mergeable PRs.
- **Example:** #1063's reviewer zhikaip rejected docstring claims like 'the framework is strictly larger' as 'too strong,' insisting the smooth-on-punctured-space formulation must remain valid.

### Verify in the live repo whether a change actually landed — a PR existing proves nothing
- **Rule:** Before claiming a lemma is 'already golfed/cleaned' or building on it, grep the actual .lean/.yaml files. Self-closes here carry no closing comment, so absence of a review does not mean the change was accepted.
- **Why:** Many 'golfed' lemmas were silently abandoned and the original code is still in the repo; relying on a closed PR leads to duplicated or wasted work.
- **Example:** Despite golf PRs, Fin.lean line 90 still holds the original ~69-line case-bash (#1255 abandoned) and InsertIdx.lean line 171 still requires 'h : n < m' (#1264 abandoned). The CanonicalEnsemble/MicroCanonicalEnsemble API-maps (#1266/#1267) are absent from the repo.

### Among equivalent versions, de-duplication picks the winner — terseness does not
- **Rule:** Don't assume the shortest diff wins. If an equivalent PR is already in flight, defer to it rather than opening a 'tighter' competitor.
- **Why:** Selection between functionally-equivalent golfs is about who got there / which the maintainer kept open, not which is shortest.
- **Example:** For adiabatic_relation_log, the tersest version #1247 (6 lines) was dropped; the kept-and-merged winner #1246 (11 lines) won by de-duplication, with the 9-line #1234 also closed as 'almost identical.'

### Use the maintainer-blessed linter-cleanup template and verify locally
- **Rule:** For a linter cleanup: touch one file (or a tight set), change no proof statements or meanings, remove the matching LinterExemption.txt line, and verify with lake build + runPhyslibLinters + lint-style before opening.
- **Why:** The maintainer literally dry-ran this exact 'fix linters + drop the exemption line' workflow as the canonical pattern; following it makes the PR trivially reviewable.
- **Example:** #1220 was an explicit test of this workflow on Superadditive.lean ('This was a test so closing it'); the merged per-file linter PRs #1224/#1225/#1228... follow the same one-file template.

## Pre-PR checklist
- [ ] Grep the PR tracker (open AND recently-closed) for the exact lemma/file name — abort or coordinate if anyone already has one in flight.
- [ ] Confirm the change isn't already done: grep the live .lean/.yaml files; don't trust that a closed PR means it landed.
- [ ] Scope to ONE file (or a tight, cohesive set) and a single concept; no bundled unrelated fixes.
- [ ] If touching LinterExemption.txt, remove exactly the one matching line for the file you fixed.
- [ ] Write genuinely descriptive module/decl docstrings — not stubs that merely silence docBlame/ERR_MOD.
- [ ] Change no proof statements, lemma signatures, or meanings in a 'cleanup' PR.
- [ ] Run lake build, runPhyslibLinters, and lint-style locally; paste the verification list in the PR.
- [ ] Keep AI assistance human-curated and small; do NOT open it as an autonomous-agent/Copilot PR or lead the body with 'generated entirely by AI'. Add a Co-authored-by trailer if AI was used.
- [ ] Don't open a PR that's blocked on another PR or a scaffold/placeholder — wait for the dependency to merge, then submit a tiny follow-up.
- [ ] Pick your single best version locally and open ONE PR you will see through; don't open-then-re-roll.
- [ ] Route anything exploratory or large/foundational to PhyslibAlpha, not strict main Physlib.
- [ ] Skim docs/ReviewGuidelines.md, AGENTS.md, and AI-POLICY.md; expect iterative back-and-forth, not a one-shot mega-PR.
- [ ] Don't overclaim in docstrings ('strictly larger', 'cannot be described') — state scope precisely.
- [ ] If a reviewer proposes a lighter approach, pivot and resubmit scoped-down rather than self-closing.

## Per-analyst closure reasons

### Duplicate / superseded GOLF & auto-task PRs in HEPLean/PhysLean — why only one of several competing auto-generated versi
- **#1234** [duplicate-superseded] — Closed by jstoobysmith because a near-identical competing golf of the SAME lemma (adiabatic_relation_log) existed. He stated on the winner #1246: 'Interestingly this is almost identical to #1234. Will close then and leave this one open.' Three independent auto-golf runs (#1234 jstoobysmith 9-line, #1246 yidiq7 11-line, #1247 yidiq7 6-line) all targeted the same lemma; only yidiq7's #1246 was kept, approved ('Approved. will merge now.') and merged. Selection was de-duplication, NOT quality — the 9-line #1234 was functionally equivalent. #1234's timeline shows cross-referenced #1246 then closed seconds later.
- **#1247** [duplicate-superseded] — yidiq7 opened BOTH #1246 and #1247 for the same lemma and self-closed #1247 as their own duplicate, keeping #1246. yidiq7 on #1246: 'I also found the same issue #1247. I am adding some prompts asking Claude to check the current PR list first.' Root cause explicitly identified by the author: the auto-golf script did not check the existing PR list before picking a target.
- **#1254** [duplicate-superseded] — Self-closed by author (jstoobysmith) just 4 minutes after opening (open 11:37:43, closed 11:41:50), with no review and no comment. Superseded by his OWN re-rolled version #1255 (opened 15 min later at 11:56 as an 'auto-golf(...)' re-run, 3 lines vs #1254's 4 lines, folding Fin.ext_iff into the simp set). Pattern: author re-ran the auto-golf tool and dropped the first attempt.
- **#1255** [abandoned-by-author] — Self-closed the next day (06-25 08:43) with no review and no closing comment. The golf NEVER landed: Physlib/Mathematics/Fin.lean line 90 still contains the original ~69-line nested by_cases/omega case-bash, not the proposed 'simp only [...]; split_ifs <;> omega'. No competing PR merged the golf either. The author abandoned the auto-golf of this lemma entirely — likely the terse split_ifs<;>omega output was deemed not worth merging / too fragile, given it was dropped without explanation.
- **#1264** [abandoned-by-author] — Self-closed by jstoobysmith ~2 minutes after opening (08:35→08:37), no review, no comment. The proposed generalization (weaken take_insert_gt hypothesis from n<m to n≤m) was never applied: Physlib/Mathematics/List/InsertIdx.lean line 171 still reads '(n m : ℕ) → (h : n < m) → ...'. A throwaway auto-task PR the author immediately abandoned.
- **#1266** [superseded-by-refactor] — This one was actually APPROVED ('Looks good!') and given the 'ready-to-merge' label — yet still closed unmerged. jstoobysmith asked: 'Actually are you ok if we close this PR and redo it with the new task to get the improved description.' doxtor6 agreed: 'Sure, no problem!' So a fully-approved PR was discarded to be REGENERATED by an improved auto-task prompt. The CanonicalEnsemble API-map.yaml is NOT in the repo (only the merged #1265 DampedHarmonicOscillator API-map exists), so the redo had not landed as of the repo snapshot. Lesson: even approval does not guarantee merge when the maintainer is iterating on the generating tool.
- **#1267** [abandoned-by-author] — Self-closed by jstoobysmith 5 minutes after opening (12:47→12:52), no review, no comment. Part of the API-map.yaml auto-task cluster (#1266 Canonical, #1267 MicroCanonical, #1268 Time) generated by the same script — #1266 was explicitly being redone with an 'improved description' task, and #1267/#1268 were dropped in the same iteration. The MicroCanonicalEnsemble API-map.yaml is not present in the repo. A quick auto-generated PR closed almost immediately as the maintainer decided to regenerate the whole batch with a better task definition.

### Why these four closed-but-not-merged HEPLean/PhysLean PRs were rejected/abandoned, and what a first-time contributor (ab
- **#1195** [too-large-scope] — Author/maintainer jstoobysmith self-closed with the explicit comment: 'Closing this, as will hopefully be made in a more bitesize approach.' No reviewer ever engaged (0 reviews). It was a single 61-file, +5153/-2273 AI-generated reformat ('This was done entirely using Claude Opus 4.8', 'Pure formatting change'). It was superseded NOT by one competing PR but by a stream of small per-file PRs that enable the linter file-by-file and remove each from the exemption list (#1224, #1225, #1228, #1240 merged; #1244 'clear 56 files from the linter exemption list' open). The big-bang formatting approach was abandoned in favor of incremental per-file PRs — directly analogous to a linter cleanup.
- **#1146** [approach-rejected] — 243-file IsManifold instance. Reviewer jstoobysmith did not review it; instead he proposed a lighter alternative: 'If you want to use your manifold stuff in Mathlib now, the best way to do that is to include it here with the same name as it is in Mathlib, then when we bump, it will result in an error, to tell us to remove it added here.' Author Bergschaf self-closed ~100 min later with no rebuttal. So: sweeping 243-file approach rejected in favor of a minimal name-mirroring stopgap; also abandoned-by-author (no second round) and too-large-scope.
- **#1221** [superseded-by-refactor] — Created already labeled 'blocked-by-PR' with body 'This is waiting for #1213'. Its huge deletion count (-2192) was old pre-representation contraction code. Once blocker #1213 ('Representation on Lorentz Vectors') MERGED, author jstoobysmith force-pushed, cross-referenced #1253 ('refactor: Add Contractions in terms of representations', only +146/-0 across 2 files), and closed #1221 the same minute. Clean small refactor #1253 replaced the bloated blocked PR. Not a quality failure — a deliberate supersede once the dependency landed.
- **#1061** [ai-policy] — Copilot-authored (author_association NONE / bot). Timeline: jstoobysmith assigned Copilot and triggered copilot_work_started at 14:30:35, then CLOSED it at 14:31:07 — 35 seconds later, before meaningful review, zero comments. This is systemic: every Copilot-authored PR in the repo (#1049, #1047, #981, #980, #827, #712) is closed unmerged — 0 merged. Autonomous coding-agent PRs are categorically not accepted here regardless of the (reasonable) content.

### Post-mortem of 5 closed-but-not-merged HEPLean/PhysLean (Physlib) PRs, to extract process/convention lessons for a first
- **#1140** [duplicate-superseded] — Not a quality rejection; author addressed every review point. Reviewer or4nge19 flagged the object overlaps an advanced-WIP intrinsic jet/variational pipeline already in Physlib and is 'not yet a jet bundle... but the coordinate table of a flat trivial local model.' Maintainer jstoobysmith offered the lighter-review sandbox: 'you are welcome to develop this in the new PhyslibAlpha - for which the review process will be quicker.' Author agreed, opened #1189 (MERGED into PhyslibAlpha), and self-closed #1140 'to avoid keeping two parallel reviews of the same CFT stack.' Root cause: a large exploratory coordinate-first multi-PR foundational stack belongs in PhyslibAlpha, not strict main Physlib, and it duplicated in-progress work.
- **#1228** [convention-quality] — Closed ~2h after opening by maintainer jstoobysmith: 'I'm going to close this without merging, just because I think the doc-string could be better. I've updated the script prompt to include something about the module-docstring.' The PR mechanically satisfied the docBlame/ERR_MOD linters and removed the file from LinterExemption.txt, but the docstring quality was judged insufficient. The maintainer chose to improve the generation prompt and redo it rather than iterate on the PR. #1229 (merged same day) is a DIFFERENT file by the same author cohort, so it is a parallel cleanup, not a true supersede. Root cause: satisfying the linter is necessary but not sufficient; PhysLean wants genuinely descriptive docstrings.
- **#1149** [approach-rejected] — Maintainer's own PR, closed 'in favour of #1187' (MERGED, by jfindlay). Reviewer jfindlay argued the single AI-POLICY.md file would not be auto-discovered by code agents ('how likely for a code agent to automatically find AI-POLICY.md... unlikely in general') and pushed to split human-facing rules (AI-POLICY.md) from agent-facing instructions (AGENTS.md), plus concrete refinements on PR-scope ('single coherent concept'), Co-authored-by trailers, and proof-structuring guidance. #1187 implemented that two-file split and merged. Root cause: a materially better structure proposed in review superseded the original approach.
- **#1063** [stale] — Maintainer's own scaffolding PR: a docstring-only Distributional EM Basic.lean explicitly blocked ('waiting for #1062'). #1062 merged 2026-04-30 but #1063 then sat until 2026-06-11 and was self-closed with no closing comment. Reviewer zhikaip pushed back that the docstring claims were too strong ('the framework is strictly larger... is too strong as well'; the smooth-on-punctured-space formulation must remain valid), an unresolved framing disagreement. Distributional/Basic.lean later landed via other work (e.g. #1277). Root cause: a blocked placeholder/scaffold PR with unresolved framing went stale and was superseded by the real development.
- **#1220** [other] — Maintainer's own PR, closed 7 minutes after opening: 'This was a test so closing it based on that reason.' It was a deliberate dry-run of the exact 'fix linters + remove from LinterExemption.txt' workflow (Superadditive.lean), not a real contribution; the file remains in scripts/LinterExemption.txt. No reviewer rejection. Value is as a template/example of the linter-cleanup pattern, not a cautionary tale.

### test
- **#603** [approach-rejected] — test
