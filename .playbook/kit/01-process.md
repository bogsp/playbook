---
file: '.playbook/kit/01-process.md'
responsibility: 'Entry state: phase, last, next, open flags, active expansions.'
ai_instructions: 'Read first, every session. Overwrite in place at session end. Keep each line within line-max; detail goes to a linked file.'
archive_rule: 'N/A. Overwrite in place.'
owner: project
max-bytes: 2048
max-lines: 20
line-max: 200
entry-shape: 'Last: <=160 chars -> refs'
---

# Process

Phase: Work
Last: K-71 published (create-playbook 3.3.0, playbook-skill 3.2.0, templateVersion 2.2.0); K-72 archive roll-over + kanban Done trim done; X4 refined with LJS hard-cap rule -> 05-kanban.md
Next: K-73 (checker false-positive fix) and K-74 (K-67/K-68 date anomaly), then Q-07 to Q-10, then pipeline optimizations -> 05-kanban.md
Open: questions Q-07 to Q-10 logged for discussion; K-73/K-74 queued -> 02-exploration.md
In flight: none
