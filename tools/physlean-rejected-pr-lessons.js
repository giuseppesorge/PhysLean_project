export const meta = {
  name: 'physlean-rejected-pr-lessons',
  description: 'Study closed-unmerged (rejected/abandoned) PhysLean PRs to extract why they failed and write reusable lessons',
  phases: [
    { title: 'Dissect', detail: '4 analysts over rejected PRs by failure category' },
    { title: 'Distill', detail: 'synthesize reusable lessons.md content' },
  ],
}

const GH = 'HEPLean/PhysLean'
const REPO = '/Users/gsorge/Desktop/workspace/PhysLean'

const GROUPS = [
  { key: 'golf-races', focus: 'Duplicate / superseded GOLF & auto-task PRs (only one of several competing versions lands)',
    prs: '#1234 & #1247 (both golf adiabatic_relation_log — compare with the MERGED #1246), #1254 & #1255 (both touch succAbove_succAbove_predAboveI), #1264, #1266, #1267. Determine which competing PR (if any) was merged instead and why these were dropped.' },
  { key: 'too-large', focus: 'Oversized PRs that were closed unmerged (scope/size failures)',
    prs: '#1195 (+5153/-2273, 61 files, "QuantumInfo line lengths <100"), #1146 (243 files, IsManifold instance), #1221 (47 files, Contractions), #1061 (42 files, copilot agent). Was the reason size, or were they superseded/split?' },
  { key: 'process', focus: 'Discussion-heavy or superseded/abandoned PRs — process & convention lessons',
    prs: '#1140 (7 comments, coordinate-level jet points), #1228 (docs, vs merged #1229), #1149 (feat: AI-policy), #1063 (Start split of Distributional EM), #1220 (Superadditive linters)' },
  { key: 'approach-353', focus: 'Directly relevant to issue #353 + rejected APPROACHES (global enable vs incremental)',
    prs: '#603 (closed-UNMERGED: "Add multigoal, longLine, missingEnd linters" — the global-enable attempt). Read its full thread to learn WHY it was not merged. Also run `gh pr list --repo HEPLean/PhysLean --state closed --search "linter OR erw OR style" --limit 30` and inspect 2-3 other closed style/linter PRs.' },
]

const A_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['focus','prsExamined','closureReasons','lessons','evidence'],
  properties: {
    focus: { type: 'string' },
    prsExamined: { type: 'array', items: { type: 'string' }, description: 'e.g. "#1234 closed, superseded by merged #1246"' },
    closureReasons: { type: 'array', items: {
      type: 'object', additionalProperties: false,
      required: ['pr','category','reason'],
      properties: {
        pr: { type: 'string' },
        category: { type: 'string', enum: ['duplicate-superseded','too-large-scope','convention-quality','ai-policy','abandoned-by-author','approach-rejected','superseded-by-refactor','stale','other'] },
        reason: { type: 'string', description: 'the concrete observed reason (quote closing comment / cite superseding PR)' },
      },
    } },
    lessons: { type: 'array', items: { type: 'string' }, description: 'actionable "do/don\'t" lessons to avoid repeating these mistakes' },
    evidence: { type: 'string', description: 'how you determined closure reasons (timeline events, closing comments, superseding PRs)' },
  },
}

phase('Dissect')

const analyses = (await parallel(GROUPS.map(g => () =>
  agent(
    `You are doing a post-mortem on CLOSED-BUT-NOT-MERGED (rejected/abandoned) pull requests in ${GH}, to extract reusable lessons so a new contributor avoids the same mistakes. Focus: ${g.focus}.

Repo cloned at ${REPO}. The contributor is about to make their first PR (a multiGoal-linter cleanup); we want to learn what gets PRs REJECTED here.

PRs to dissect: ${g.prs}

For each, use real tools to find the TRUE reason it didn't merge (not just that it closed):
- \`gh api repos/${GH}/pulls/<n> --jq '{title,state,merged,additions,deletions,changed_files,body}'\`
- \`gh api repos/${GH}/issues/<n>/comments --jq '.[].body'\` (esp. the CLOSING comment)
- \`gh api repos/${GH}/issues/<n>/timeline\` or \`gh pr view <n> --repo ${GH} --json closed,closedAt,reviews,comments\` — look for "closed", "cross-referenced", and a MERGED PR that superseded it
- \`gh api repos/${GH}/pulls/<n>/reviews --jq '.[].state'\` (CHANGES_REQUESTED?)

Common patterns to test for: superseded by a competing/duplicate PR (note WHICH one merged), PR too large/unscoped, convention/quality issues reviewers flagged, AI-policy problems, author abandoned after change-requests, or the whole APPROACH was rejected (e.g. global linter-enable vs incremental). Categorize each and ground it in what you actually read. Return the structured card.`,
    { label: `dissect:${g.key}`, phase: 'Dissect', schema: A_SCHEMA }
  )
))).filter(Boolean)

phase('Distill')

const L_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['lessons','quickChecklist','topPitfalls'],
  properties: {
    lessons: { type: 'array', items: {
      type: 'object', additionalProperties: false,
      required: ['title','rule','why','example'],
      properties: {
        title: { type: 'string' },
        rule: { type: 'string', description: 'the do/don\'t rule, imperative' },
        why: { type: 'string' },
        example: { type: 'string', description: 'the rejected PR(s) that illustrate it' },
      },
    } },
    quickChecklist: { type: 'array', items: { type: 'string' }, description: 'pre-PR checklist to avoid these rejections' },
    topPitfalls: { type: 'array', items: { type: 'string' }, description: 'the 3-5 highest-frequency failure modes' },
  },
}

const distilled = await agent(
  `Synthesize these post-mortems of REJECTED ${GH} PRs into reusable lessons for a contributor's persistent skill file. Findings JSON:

${JSON.stringify(analyses, null, 2)}

Produce structured lessons (title, rule, why, example), a pre-PR quick checklist, and the top failure modes. Be concrete and cite the example PR numbers. These will be saved to a lessons.md that the contributor reads before every PhysLean PR.`,
  { label: 'distill', phase: 'Distill', schema: L_SCHEMA }
)

return { analysisCount: analyses.length, analyses, distilled }
