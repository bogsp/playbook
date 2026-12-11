---
file: '.playbook/kit/05-kanban.md'
responsibility: 'Optional board for work that needs status, blockers or owners.'
ai_instructions: 'Move a ticket by editing its column. Top of a column is next. Keep the last 10 Done as one line each.'
archive_rule: 'Done tickets beyond the latest 10 move to _archives/kanban/.'
owner: project
max-bytes: 5120
max-lines: 50
line-max: 200
entry-shape: '[K-nn] title <=80 | type | blocked-by | -> link'
---

# Kanban

## Backlog
[K-73] Skip generic bracket placeholders in check.js single-home-fact scan (shared across independent templates) | CODE | none | -> packages/create-playbook/lib/check.js
[K-74] K-67/K-68 sit in Done with no done-date (blocked-by: none); confirm actually done or move to correct column | DDA | none | -> 05-kanban.md

## In Progress

## Blocked


## Done
[K-72] Rolled 04-progress.md 2026-11-05/11-26 entries to archive, restoring budget headroom | DDA | done 2026-12-11 | -> _archives/progress/2026-11.md
[K-71] Publish create-playbook 3.3.0 / playbook-skill 3.2.0 (templateVersion 2.2.0) | SYNC | done 2026-12-11 | -> CHANGELOG.md
[K-66] Publish create-playbook with C12 (templateVersion 2.1.0; package version bump) | SYNC | done 2026-11-29 | -> CHANGELOG.md
[K-64] Lean mode for small projects | DDA | done 2026-11-29 | -> _refs/questions/Q-12.md
[K-63] Stable anchors for citations, not section numbers | DDA | done 2026-11-29 | -> _refs/questions/Q-12.md
[K-62] Protected files list with the version stamp (Q-06) | DDA | done 2026-11-29 | -> _refs/questions/Q-12.md
[K-69] Add post-session workflow distillation, Task Brief shape & expansion path fix (Q-13) | DDA | done 2026-11-29 | -> _refs/questions/Q-13.md
[K-68] Audit embedded AI directives across rules.md and kit templates (D-01) | DDA | none | -> _refs/questions/Q-11.md
[K-67] Shape proactive start, progressive-disclosure cues & agent brief standards | DDA | none | -> _refs/questions/Q-11.md
[K-70] Rule C13 and failure sections in templates (2.2.0), from Sage D219 | DDA | done 2026-12-05 | -> CHANGELOG.md
