export const meta = {
  name: 'physlean-quality-bar',
  description: 'Study the quality bar of accepted PhysLean PRs and produce a rubric + a plan to exceed it for issue #353',
  phases: [
    { title: 'Analyze', detail: '5 analysts: linter-cleanup, erw, feat, golf/auto-task, reviewer behavior' },
    { title: 'Synthesize', detail: 'rubric + exceed-the-bar plan for #353' },
  ],
}

const REPO = '/Users/gsorge/Desktop/workspace/PhysLean'
const GH = 'HEPLean/PhysLean'

const ANALYSTS = [
  {
    key: 'linter-cleanup',
    focus: 'Linter-cleanup / multiGoal / enable-linter PRs — the DIRECT precedent for issue #353',
    prs: '#1277 (remove multiGoal warnings in CrossProduct — the closest precedent), #1240, #1225, #1224, #1262, #1212, #1273, #1229. Also fetch CLOSED-UNMERGED #603 (the global enable attempt that did NOT land) and read why.',
  },
  {
    key: 'erw',
    focus: 'erw-removal refactor PRs (relevant since the same file also has erws)',
    prs: '#1227, #1214. Also find older merged erw-removal PRs via `gh pr list --repo HEPLean/PhysLean --state merged --search "erw" --limit 20` (e.g. #478/#487/#497) and inspect 2-3.',
  },
  {
    key: 'feat',
    focus: 'High-quality feature PRs — what an above-bar contribution looks like (API design, docstrings, numbered sections, description, reviewer asks)',
    prs: '#1250, #1245, #1239, #1218, #1208, #1222, #1213, #1226, #1241, #1242',
  },
  {
    key: 'golf',
    focus: 'Golf / refactor / auto-task PRs — the automated task system and the golf quality bar',
    prs: '#1279, #1271, #1261, #1259, #1258, #1252, #1249, #1248, #1246, #1251, #1265, #1211 (the "AI task runner" issue — read it to understand the auto-task pipeline)',
  },
  {
    key: 'reviewer',
    focus: 'Reviewer behavior & process — what reviewers (esp. maintainer jstoobysmith) consistently request, how many review rounds, the tag system / awaiting-author dynamics in practice',
    prs: '#1250, #1245, #1239, #1218, #1216, #1222, #1213, #1212, #1205, #1235 — read each PR\'s /reviews and review /comments, not just the diff',
  },
]

const A_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['focus','prsExamined','findings','reviewerAsks','conventions','antipatterns','exemplary','lessonsForUs'],
  properties: {
    focus: { type: 'string' },
    prsExamined: { type: 'array', items: { type: 'string' }, description: 'e.g. "#1277 +15/-7 1f, 1 review round"' },
    findings: { type: 'string', description: 'prose: size profile, description quality, review rounds, anything notable observed in the actual diffs/threads' },
    reviewerAsks: { type: 'array', items: { type: 'string' }, description: 'recurring concrete requests reviewers made' },
    conventions: { type: 'array', items: { type: 'string' }, description: 'concrete accepted conventions: commit-msg format, naming, docstring/section style, file placement' },
    antipatterns: { type: 'array', items: { type: 'string' }, description: 'things that drew pushback / awaiting-author / changes-requested / were closed unmerged' },
    exemplary: { type: 'string', description: 'the single PR that best exemplifies the bar, and why' },
    lessonsForUs: { type: 'array', items: { type: 'string' }, description: 'specific, actionable lessons for OUR first PR: a multiGoal cleanup of Physlib/Mathematics/InnerProductSpace/Basic.lean (37 warnings)' },
  },
}

phase('Analyze')

const analyses = (await parallel(ANALYSTS.map(a => () =>
  agent(
    `You are studying the quality bar of ACCEPTED pull requests in the ${GH} repo, focus area: ${a.focus}.

The repo is cloned at ${REPO} (source under Physlib/, QuantumInfo/, PhyslibAlpha/; project renamed PhysLean->Physlib). The user is a strong Lean/Mathlib contributor (formalized the Prime Number Theorem) about to make their FIRST PhysLean PR: a multiGoal-linter cleanup of Physlib/Mathematics/InnerProductSpace/Basic.lean (37 warnings), mirroring merged precedent #1277. The GOAL is to land a PR ABOVE the typical accepted bar.

PRs to examine: ${a.prs}

For EACH PR use real tools:
- \`gh api repos/${GH}/pulls/<n>\` (title, body, additions/deletions, changed_files, merged, labels)
- \`gh api repos/${GH}/pulls/<n>/reviews\` and \`gh api repos/${GH}/pulls/<n>/comments\` (review verdicts + inline asks)
- \`gh api repos/${GH}/pulls/<n>/commits --jq '.[].commit.message'\` (commit message format)
- inspect the actual changed files in the clone where useful (Read/Grep)

Extract the REAL, OBSERVED quality bar: PR size norms, commit-message format (e.g. \`refactor(scope): ...\`), PR-description expectations, how many review rounds, what reviewers (esp. jstoobysmith) repeatedly ask for, what conventions accepted PRs follow (docstrings, numbered \`## i. Overview\` sections, lemma vs theorem, file placement), and what drew pushback. Ground every claim in something you actually saw. Then give concrete lessons for OUR #353 PR. Return the structured card.`,
    { label: `analyze:${a.key}`, phase: 'Analyze', schema: A_SCHEMA }
  )
))).filter(Boolean)

phase('Synthesize')

const S_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['qualityBarRubric','exceedTheBarChecklist','pr353Plan','prTitle','commitMessage','prDescriptionSkeleton','risks','openQuestionsForMaintainer'],
  properties: {
    qualityBarRubric: { type: 'array', items: { type: 'string' }, description: 'the observed bar: what a typical ACCEPTED PR satisfies (size, msg format, description, conventions, review interaction)' },
    exceedTheBarChecklist: { type: 'array', items: { type: 'string' }, description: 'concrete things to do to land ABOVE the bar — anticipate reviewer asks before they make them' },
    pr353Plan: { type: 'string', description: 'step-by-step plan for the InnerProductSpace/Basic.lean multiGoal cleanup PR' },
    prTitle: { type: 'string', description: 'exact PR/commit title in the repo conventional style' },
    commitMessage: { type: 'string', description: 'full commit message incl. the Co-authored-by trailer' },
    prDescriptionSkeleton: { type: 'string', description: 'a ready-to-fill PR description matching the repo norm' },
    risks: { type: 'array', items: { type: 'string' } },
    openQuestionsForMaintainer: { type: 'array', items: { type: 'string' }, description: 'things the human should clarify on Zulip/issue before/while doing the PR (e.g. why #603 was closed)' },
  },
}

const synthesis = await agent(
  `You are synthesizing a quality-bar study of accepted ${GH} PRs into (a) a rubric describing the ACCEPTED bar and (b) a concrete plan to EXCEED it for the user's first PR: a multiGoal-linter cleanup of Physlib/Mathematics/InnerProductSpace/Basic.lean (37 warnings), precedent #1277.

Here are the five analysts' findings as JSON:

${JSON.stringify(analyses, null, 2)}

Repo conventions you must honor (from AGENTS.md/ReviewGuidelines): lemma not theorem; no sorry/axiom/True; docstrings on defs; numbered \`## i. Overview\`/section style; one PR = one coherent concept; small PRs; commit trailer \`Co-authored-by: Claude Opus 4.8 <no-reply+claude-opus-4-8@anthropic.com>\`; the human (not AI) talks to reviewers. The cleanup must change ONLY proof formatting (add \`·\` focusing bullets etc.) — it must not alter any statement, and the file must still build with zero multiGoal warnings.

Produce the structured result: a crisp rubric, an exceed-the-bar checklist, a step plan, exact PR title + commit message + PR description skeleton, risks, and open questions for the maintainer. Be specific and grounded in the analysts' observations.`,
  { label: 'synthesize', phase: 'Synthesize', schema: S_SCHEMA }
)

return { analysisCount: analyses.length, analyses, synthesis }
