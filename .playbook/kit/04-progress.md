---
file: '.playbook/kit/04-progress.md'
responsibility: 'Append-only log of events: one line each.'
ai_instructions: 'Add one line per event at the bottom, naming what happened, what was decided and why in brief, with refs to the files holding detail. Never edit or delete past lines.'
archive_rule: 'Over budget, the oldest lines move verbatim to _archives/progress/YYYY-MM.md.'
owner: project
max-bytes: 6144
max-lines: 40
line-max: 250
entry-shape: 'date | Completed|Decided|Fixed | <=160 chars | refs'
---

2026-11-28 | Completed | Extracted video insights and logged Q-13 / K-69 for workflow distillation & Task Brief | -> _refs/questions/Q-13.md
2026-11-29 | Completed | Applied Q-13 / K-69 updates (Task Brief, workflow distillation, video-insights path) | -> _refs/questions/Q-13.md
2026-11-29 | Decided | Added protected file list, hash drift warnings & .version stamping to update.js | -> packages/create-playbook/lib/update.js
2026-11-29 | Completed | Finished K-62 protected files list, .version checks & rebuilt templates/assets | -> packages/create-playbook/lib/update.js
2026-11-29 | Completed | Shipped create-playbook check subcommand for K-58 | -> packages/create-playbook/lib/check.js
2026-11-29 | Completed | Added K-60 single-home fact duplication check to create-playbook check | -> packages/create-playbook/lib/check.js
2026-11-29 | Completed | Added K-63 positional section citation warning to create-playbook check | -> packages/create-playbook/lib/check.js
2026-11-29 | Completed | Added K-64 lean pipeline mode option and minimal scaffold path | -> packages/create-playbook/lib/scaffold.js
2026-11-29 | Completed | Bumped create-playbook to 3.2.0 with templateVersion 2.1.0 (K-66) | -> packages/create-playbook/package.json
2026-11-29 | Completed | Added on-demand repo fetch, recalibration, situational hints, and CI check -> .github/workflows/playbook-check.yml
2026-12-05 | Decided | Creator approved in chat: push Sage's failure-path standard to Playbook as rule C13 and template sections (same route as C12; Q-10 stage-gate question still open) | CHANGELOG.md
2026-12-05 | Completed | K-70 templateVersion 2.2.0: C13; Failure Paths and Side Effects in component; Roads, Events, Failure Routing, Ledger in coordinator; flow and contract notes; skill assets rebuilt; drift, budget and e2e pass | CHANGELOG.md
2026-12-11 | Fixed | Ran create-playbook check on this repo; fixed stray literal \n and invalid "In Progress" status on a 2026-11-29 entry; bumped line-max 240->250 for the 246-char K-70 line (X4) | -> 05-kanban.md
2026-12-11 | Decided | Logged X4 (budget overage handling: bump threshold + queue archive roll-over) in _index.md Project Rules, per Creator's standing instruction | _index.md
2026-12-11 | Decided | Refined X4 via LJS: hard cap = 1.2x declared threshold; under cap bump+queue, over cap archive now and restore the value | _index.md
2026-12-11 | Completed | K-71: bumped create-playbook 3.2.0->3.3.0, playbook-skill 3.1.0->3.2.0 for templateVersion 2.2.0; build, zips, e2e test, budget and drift checks all pass | CHANGELOG.md
2026-12-11 | Completed | K-72: rolled 2026-11-05/11-26 entries (13 lines) to _archives/progress/2026-11.md, restoring 04-progress.md headroom | -> _archives/progress/2026-11.md
2026-12-11 | Completed | Rolled K-65 out of kanban Done (12->11) to _archives/kanban/done-2026-11.md; flagged K-67/K-68 no-date anomaly as K-74 | -> 05-kanban.md
2026-12-11 | Completed | Rolled K-58/K-60 out of kanban Done (12->10) to _archives/kanban/done-2026-11.md to restore the latest-10 rule | -> 05-kanban.md
2026-12-11 | Completed | K-73: normalizeFactLine in check.js now skips whole-line bracket placeholders, clearing the concern.md/integration.md false positive; bumped create-playbook 3.3.0->3.3.1 | -> packages/create-playbook/lib/check.js
2026-12-11 | Completed | K-74: confirmed via 2026-11-26 progress entries that K-67 and K-68 were done that day; stamped done 2026-11-26 in kanban, closing the no-date anomaly | -> 05-kanban.md
2026-12-12 | Completed | K-75: added core rule C14 (explain IDs and terms in plain words) to rules.md copies, CHANGELOG 2.3.0, templateVersion 2.3.0; packages not republished | -> CHANGELOG.md
2026-12-16 | Decided | Owner directive queued (K-76): compress shipped template copy, same meaning, source files only; owner approves publish. | -> _refs/directives/compress-templates.md
2026-12-28 | Fixed | Cleanup table stages 6-9 match pipeline.md (Tests, Work, QA, Handoff); skill assets not rebuilt | playbook/.playbook/maintenance.md
2026-12-28 | Fixed | Shipped template phase list and domain maps include Tests and QA | playbook/.playbook/kit/01-process.md vocabulary-*/_index.md
2027-01-02 | Decided | D-22: kit budgets are targets that warn; roll-over only above 1.5x target or for finished material (C11); four rule files edited, assets rebuilt | -> _refs/decisions/D-22.md
2027-01-02 | Fixed | Baseline, not fixed: pnpm budget script broken, Biome 36 errors 8 warnings, progress file has mixed CRLF/LF; drift now clean; resync deferred | -> _refs/decisions/D-22.md
