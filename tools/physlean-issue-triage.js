export const meta = {
  name: 'physlean-issue-triage',
  description: 'Triage candidate PhysLean "first" issues against the real cloned code for an analysis/number-theory contributor',
  phases: [{ title: 'Triage', detail: 'one deep assessor per candidate issue' }],
}

const REPO = '/Users/gsorge/Desktop/workspace/PhysLean'

const CANDIDATES = [
  { n: 385, t: 'Remove `erw`s', labels: 'good first issue, help-wanted' },
  { n: 353, t: 'Multigoal linter', labels: 'good first issue, help-wanted' },
  { n: 341, t: 'Properties of the Pauli matrices', labels: 'formalization' },
  { n: 346, t: 'Basic examples for Quantum Mechanics', labels: 'formalization' },
  { n: 457, t: 'Formalization: Derivatives and SpaceTime', labels: 'help-wanted' },
  { n: 738, t: 'ClassicalMechanics.HarmonicOscillator.Basic', labels: '' },
  { n: 723, t: 'Electromagnetism.Electrostatics.Basic', labels: '' },
  { n: 443, t: 'Improvement of module documentation', labels: 'help-wanted' },
]

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['number','title','status','effort','fit','prerequisites','relevantFiles','evidence','firstStep','recommend','oneLineWhy'],
  properties: {
    number: { type: 'integer' },
    title: { type: 'string' },
    status: { type: 'string', enum: ['open-unclaimed','claimed','has-open-PR','wip','likely-done','unclear'] },
    claimNote: { type: 'string', description: 'who claimed / PR link / why, if any' },
    effort: { type: 'string', enum: ['S','M','L','XL'], description: 'S=<1day, M=few days, L=1-2wk, XL=more' },
    fit: { type: 'string', enum: ['high','medium','low'], description: 'fit for a contributor strong in mathematical analysis & number theory (formalized PNT in Lean), newer to physics' },
    prerequisites: { type: 'string', description: 'math/physics/Lean background or mathlib areas needed' },
    relevantFiles: { type: 'array', items: { type: 'string' }, description: 'concrete file paths in the clone' },
    evidence: { type: 'string', description: 'what you actually found in the code: do the declarations exist? any sorry? recently touched? does the issue look stale?' },
    firstStep: { type: 'string', description: 'the very first concrete action to take on this issue' },
    recommend: { type: 'boolean', description: 'recommend as a good FIRST task to take on now' },
    oneLineWhy: { type: 'string' },
  },
}

phase('Triage')

const cards = (await parallel(CANDIDATES.map(c => () =>
  agent(
    `You are triaging GitHub issue #${c.n} ("${c.t}", labels: ${c.labels || 'none'}) in the HEPLean/PhysLean repo, on behalf of a contributor whose strength is MATHEMATICAL ANALYSIS and NUMBER THEORY — they formalized the Prime Number Theorem in Lean/Mathlib — but who is newer to physics. Goal: decide if this is a good FIRST task to take on right now.

The repo is cloned at ${REPO}. IMPORTANT layout note: the project was renamed PhysLean -> Physlib, so source lives under Physlib/, QuantumInfo/, and PhyslibAlpha/ (NOT a "PhysLean/" dir). Namespaces are typically Physlib.*.

Do ALL of this, using real tools:
1. Read the issue text + discussion: run \`gh api repos/HEPLean/PhysLean/issues/${c.n}\` and \`gh api repos/HEPLean/PhysLean/issues/${c.n}/comments\`. Note assignees, "I'll take this" comments, and any linked/closing PRs.
2. Locate the relevant code in the clone with Grep/Glob/Read (search for the declarations, files, or namespaces the issue mentions).
3. Determine real STATUS. Critically: do NOT trust the issue title — issues can be stale. Check whether the work is already (partially) done: do the mentioned declarations exist, are they proved or do they contain \`sorry\`, were the files recently changed? For "linter"/"erw"/"docs" issues, measure the current scope (e.g. \`grep -rn 'erw' Physlib | wc -l\`).
4. Estimate effort (S/M/L/XL) and FIT for the analysis/number-theory background described above.
5. Give the concrete first step and the key file paths.

Be precise and skeptical. Return the structured card; every field grounded in what you actually observed.`,
    { label: `triage #${c.n}`, phase: 'Triage', schema: SCHEMA }
  )
))).filter(Boolean)

return { count: cards.length, cards }
