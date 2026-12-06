// Papers that use anySQL. Newest first. `short` is the project name used in the page menu. `anysqlCommit` is optional: set it only when the paper names a specific commit; otherwise the release tag is linked. Add a `pdf` or `doi` link once the paper is published.
export const PAPERS = [
  {
    id: 'unnoticed-by-design',
    short: 'Unnoticed by Design',
    title: 'Quiet Is Not Fine: What SQL over LLM Telemetry Can and Cannot Tell an Operator About Failures, Regressions and Compliance',
    authors: 'Karthikeyan Sadayamuthu',
    venue: 'International Conference on Artificial Intelligence Centric Systems, Services, and Applications (AISSA 2026)',
    place: 'San Antonio, TX, USA · 8–10 December 2026',
    session: 'TS-5 · Oral · Tue 8 Dec',
    track: 'Smart Systems and Applications',
    program: 'https://emergingtechnet.org/AISSA2026/program.php',
    status: 'accepted · oral presentation',
    year: 2026,
    bibKey: 'sadayamuthu2026quiet',
    booktitle: 'Proc. Int. Conf. Artificial Intelligence Centric Systems, Services, and Applications (AISSA)',
    summary:
      'Teams that run LLM features and agents watch their telemetry through checks that ship with observability tools, and read a quiet dashboard as nothing wrong. The paper tests that reading for three operator questions, each answered with plain SQL over the same anySQL telemetry schema: did the agent fail, did a prompt change make things worse, and can we show we complied. Across the three studies, each quiet signal hides the same few missing fields; the paper proposes a minimum evidence record that closes them and a rule that missing evidence must stay null.',
    findings: [
      'On 873 held-out benign AgentDojo sessions from 9 models, shipped loop and tool-error checks catch 30% of failures; six frozen SQL detectors catch 44% at a 6% false-alarm rate, and most of the rest leave no mark in the trace.',
      'Over thirteen prompt versions on 1,200 GSM8K and MMLU-Pro items, the shipped threshold alert catches 28% of real 5–12 point regressions on 200 items; a paired McNemar test in a dozen lines of SQL catches 95% with 0.8% false alarms.',
      'Of 13 runtime obligations from the EU AI Act, the NIST AI RMF and the OWASP Top 10, 4 can be evidenced from 4,137 agent traces, 2 in part and 7 not at all; the telemetry layer fills two gaps with values that look like evidence.',
    ],
    artifacts: 'https://github.com/sadayamuthu/unnoticed-by-design',
    artifactsWhat: 'Evaluation code, SQL queries, frozen query hashes, recorded runs and results',
    artifactsRefKind: 'commit',
    artifactsRef: 'f0d81f2',
    anysqlRole:
      'Each study replays its runs into anySQL’s tables through the public tracer API, then answers its question with plain SQL over that one schema. The artifacts pin',
    anysqlVersion: '0.2.0',
  },
  {
    id: 'untraced-by-design',
    short: 'Untraced by Design',
    title: 'Untraced by Design: Hunting Prompt-Injection Compromises in LLM Agent Telemetry with SQL',
    authors: 'Karthikeyan Sadayamuthu',
    venue: 'IEEE International Conference on Cybersecurity Systems, Technologies and Applications (CSTA 2026)',
    place: 'San Antonio, TX, USA · 8–10 December 2026',
    session: 'TS-11 · Oral · Wed 9 Dec',
    track: 'Cybersecurity Challenges in Artificial Intelligence Systems',
    program: 'https://emergingtechnet.org/CSTA2026/program.php',
    status: 'accepted · oral presentation',
    year: 2026,
    bibKey: 'sadayamuthu2026untraced',
    booktitle: 'Proc. IEEE Int. Conf. Cybersecurity Systems, Technologies and Applications (CSTA)',
    summary:
      'LLM agents read untrusted content through their tools and act on it. When an injected instruction succeeds, the evidence is split across the user’s request, the tool output that carried the instruction, and the later tool call that obeyed it. The paper shows that agent telemetry built for debugging could not answer which retrieved text came before which action, adds a per-session step sequence shared by all layers (anySQL 0.2.0), and evaluates SQL detection queries on 11,652 recorded AgentDojo sessions with queries frozen on one model and tested on four held-out models.',
    findings: [
      'A text signature catches 93.9% of successful attacks but also fires on 58.5% of attacks the model resisted: it shows that injected text arrived, not that the agent obeyed.',
      'On an attack phrased as a plain to-do item, signatures catch none; a provenance query that flags actions using identifiers the user never supplied catches 91.2%.',
      'Provenance flags 12.1% of benign sessions; requiring both provenance and an unrequested action raises precision to 0.70 at 30.2% recall.',
    ],
    artifacts: 'https://github.com/sadayamuthu/untraced-by-design',
    artifactsWhat: 'Evaluation loader, detection queries, frozen query hashes and raw results',
    artifactsRefKind: 'tag',
    artifactsRef: 'v1.0',
    anysqlRole: 'The provenance change is',
    anysqlVersion: '0.2.0',
    anysqlCommit: 'fe92f1a',
  },
]

export function paperBibtex(p) {
  return [
    `@inproceedings{${p.bibKey},`,
    `  author = {${p.authors}},`,
    `  title = {${p.title}},`,
    `  booktitle = {${p.booktitle}},`,
    `  address = {San Antonio, TX, USA},`,
    `  year = {${p.year}},`,
    `}`,
  ].join('\n')
}
