---
file: '.playbook/kit/02-exploration.md'
responsibility: 'Index of open questions, closed decisions and constraints, with links to detail.'
ai_instructions: 'One line per question or decision; put detail and reasoning in _refs/questions/ or _refs/decisions/. Do not reopen a closed decision without explicit human instruction.'
archive_rule: 'Closed decisions that affect no active task move to _archives/exploration/; the index line stays.'
owner: project
max-bytes: 4096
max-lines: 40
line-max: 200
entry-shape: 'Q-nn | question | -> link ; D-nn | date | <=160 chars | -> link'
---

# Exploration

## Open Questions

Q-01 | How should `playbook archive`, `playbook audit`, and `playbook expand` be implemented? | -> _refs/questions/Q-01.md
Q-07 | Which Sage-proven checks (owns overlap, kit budgets, progress fragments) become CLI commands? | -> _refs/questions/Q-07.md
Q-08 | Should Sage's parallel-lane protocol (D116, D117) become a Playbook feature? | -> _refs/questions/Q-08.md
Q-09 | Should kit budgets be soft guides across Playbook (Sage custom rule 8)? | -> _refs/questions/Q-09.md
Q-10 | What happens to the preserved 10-20 stub text, and did C12 meet the D-01 stage gate? | -> _refs/questions/Q-10.md

Q-11 | Shape proactive start, cue-driven progressive disclosure, and lead/worker Playbook standards | -> _refs/questions/Q-11.md
Q-13 | Add post-session workflow distillation (with gotcha step), Task Brief shape & video-insights path fix? | -> _refs/questions/Q-13.md

## Decisions

D-02 | 2026-11-29 | Layered CLI upgrade with explicit file classes, .version baseline & guided conflict pass | -> _refs/decisions/D-02.md
D-01 | 2026-10-20 | Enforce strict stage gates separating planning/exploration docs from template kit updates | -> _refs/decisions/D-01.md

## Constraints

CN-01 | Universal template files must never be modified directly during exploratory or planning phases | -> _refs/constraints/CN-01.md
