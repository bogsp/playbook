---
file: '.playbook/kit/_refs/directives/compress-templates.md'
responsibility: 'Owner directive to compress all shipped template copy: as short as possible, same purpose and meaning.'
ai_instructions: 'Read before touching any shipped file. Work one group at a time, edit source files only, and verify each group. Do not publish or resync projects without owner approval.'
archive_rule: 'Archive when every group is done and logged in 04-progress.md.'
---

> **File:** `compress-templates.md` | **Location:** `/c/Projects/playbook/.playbook/kit/_refs/directives/compress-templates.md`

# Compress Shipped Template Copy (K-76)

Owner directive, 2026-12-16: make every shipped file as short and concise as possible while keeping its purpose and meaning.

## Scope

Everything that ships to projects: `universal/playbook/` (pipeline.md, rules.md, maintenance.md, _index.md, audit.md, expansions.md, templates/), each domain's `vocabulary/` (_index.md, templates/), the READMEs and SKILL.md. Biggest first: pipeline.md (15.7 KB), rules.md (11.5), maintenance.md (10.9), vocabulary `_index.md` files (4.9 to 5.5), universal `_index.md` (5.3), templates `_index.md` (4.7).

## Method

1. Find the source of truth. `packages/create-playbook/templates`, `packages/playbook-skill/assets` and `playbook/.playbook` hold copies; `build.js` shows which are generated. Edit the source only, then rebuild.
2. Per file: list every rule, requirement and required shape in the old text; keep each; add nothing. Cut repetition, filler, and examples that restate the rule; keep one example where a shape is not obvious.
3. Never change: rule IDs and numbering, stable anchors, frontmatter fields and budget values, file names, or anything `check-drift` or the CLI checks.
4. Record before and after bytes per file in the commit message.

## Order (one commit per group)

1. pipeline.md
2. maintenance.md
3. vocabulary `_index.md` and templates, per domain
4. universal `_index.md`, `templates/`, audit.md, expansions.md
5. READMEs and SKILL.md
6. rules.md last: it ships in five copies and projects hold their own (lab, bizkit, sage), so shorter wording means a resync.

## Verify each group

`pnpm build`, `pnpm check:drift`, `pnpm budget`, `pnpm test`.

## Owner decides

Whether wording-only changes bump `templateVersion`, publishing to npm, and resyncing downstream projects. Do not publish or resync without owner approval.

## Done when

Every group is shorter, the checks pass, and before and after sizes are logged in `04-progress.md`.
