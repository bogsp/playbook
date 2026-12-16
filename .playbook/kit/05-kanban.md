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
[K-76] Compress shipped template copy; same meaning, source files only | DDA | owner OK to publish | -> _refs/directives/compress-templates.md

## In Progress

## Blocked


## Done
[K-75] Rule C14: say what an ID means (templateVersion 2.3.0); publish of packages still pending | DDA | done 2026-12-12 | -> CHANGELOG.md
[K-73] Skip generic bracket placeholders in check.js single-home-fact scan (CLI 3.3.1) | CODE | done 2026-12-11 | -> packages/create-playbook/lib/check.js
[K-72] Rolled 04-progress.md 2026-11-05/11-26 entries to archive, restoring budget headroom | DDA | done 2026-12-11 | -> _archives/progress/2026-11.md
[K-71] Publish create-playbook 3.3.0 / playbook-skill 3.2.0 (templateVersion 2.2.0) | SYNC | done 2026-12-11 | -> CHANGELOG.md
[K-66] Publish create-playbook with C12 (templateVersion 2.1.0; package version bump) | SYNC | done 2026-11-29 | -> CHANGELOG.md
[K-64] Lean mode for small projects | DDA | done 2026-11-29 | -> _refs/questions/Q-12.md
[K-63] Stable anchors for citations, not section numbers | DDA | done 2026-11-29 | -> _refs/questions/Q-12.md
[K-62] Protected files list with the version stamp (Q-06) | DDA | done 2026-11-29 | -> _refs/questions/Q-12.md
[K-69] Add post-session workflow distillation, Task Brief shape & expansion path fix (Q-13) | DDA | done 2026-11-29 | -> _refs/questions/Q-13.md
[K-70] Rule C13 and failure sections in templates (2.2.0), from Sage D219 | DDA | done 2026-12-05 | -> CHANGELOG.md
