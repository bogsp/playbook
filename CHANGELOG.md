---
file: 'CHANGELOG.md'
responsibility: 'Template version history: what changed in the files Playbook ships to projects.'
ai_instructions: 'Add a new entry at the top for every change to shipped templates and bump templateVersion in packages/template-manifest.json to match. Do not rewrite past entries.'
archive_rule: 'N/A — keep all entries; one short block per version.'
owner: playbook
---

# Changelog

Template versions. The current version is `templateVersion` in `packages/template-manifest.json`. Each scaffolded project records the version it started from in `.playbook/.version`.

## 2.3.0 — 2026-12-12

- New core rule C14 in `.playbook/rules.md`: say what an ID means. In chat, an ID (decision, question, ticket, task, flag or rule) is never used alone and never asked about alone; the plain-language summary comes first, with options and a recommendation, and acronyms and technical terms are defined on first use. IDs stay in files for traceability.
- The core-rules row in the rules table names the new rule.
- Origin: the project owner of `agency-in-a-box` could not be expected to memorize IDs such as D-04 or Q-02 when asked to approve them; requested on 2026-12-12 so other users avoid the same frustration.
- Existing projects are not upgraded automatically. To adopt C14, copy the rule line and the table wording; rule IDs are unchanged. Packages are not republished by this entry.

## 2.2.0 — 2026-12-05

- New core rule C13 in `.playbook/rules.md`: design for failure. Planning documents, flows and contracts state their failure paths; a component does one thing and names any side effect (or says none); a coordinator or sequencer decides and routes, one executor outside it acts; every ticket or resource opened is closed on every path; `N/A` needs a reason on the same line.
- `templates/component.md` gains **Failure Paths** (table with a test per row) and **Side Effects**.
- `templates/coordinator.md` gains **Roads**, **Events and Actions** (`step(state, event) -> (state, actions)`), **Failure Routing** and **Side-Effect Ledger**.
- Flow template: Undoing Steps may not be a bare `N/A`, and every step has an error branch. Contract template: Failures lists each error kind with condition, result, what is left behind, and handler; `N/A` needs a reason.
- Origin: Project Sage standard D219 (`docs/standards/design-for-failure.md` in that project), proposed by the Creator on 2026-12-05 and approved in chat for Playbook the same day.
- Existing projects are not upgraded automatically. To adopt C13, copy the rule line and the new template sections; rule IDs are unchanged.

## 2.1.0 — 2026-11-05

- New core rule C12 in `.playbook/rules.md`: fix the source; never work around it. When a requirement, interface, rule, or limit does not fit the work, stop and flag it (C1); a dummy argument, stub, adapter, duplicate, silent exception, content bent to fit a limit, or patch that leaves the cause in place is a workaround. The human decides how the source is fixed. Applies to every project and is not weakened by project rules (X).
- "When something breaks", step 3, now points to C12.
- Existing projects are not upgraded automatically. To adopt C12, copy the new rule line and the step 3 change into `.playbook/rules.md`; rule IDs are unchanged, so nothing is renumbered.

## 2.0.0 — 2026-10-18

Restructure of the shipped pipeline. Existing projects are not upgraded automatically; an upgrade path comes later.

- `.playbook/_index.md` is the single AI entry. It holds a Session Start handshake that works with and without file access.
- Rules moved to `.playbook/rules.md` (C1–C10, D1–D2, P1–P8). C9 (name what you deliver) and C10 (`In flight:` line) are new.
- The `guides/` folder is gone. Its content now lives in `pipeline.md` (starting, close-out per stage), `expansions.md` (Audit, Video Insights), `maintenance.md` (close-out, project identity) and `kit/00-guide.md` (kit use, prompts, roll-over).
- `kit/00-prompts.md` became `kit/00-guide.md`; prompts are shorter.
- Two READMEs: the project's own root `README.md` (never overwritten if present) and `.playbook/README.md` (the Playbook entry for people).
- Kit Charter: budgets and entry shapes per kit file; roll-over to `_archives/`.
- Kit templates are lean: budgets and entry shapes in each file's frontmatter, no rules prose. Kit file rules moved to `kit/00-guide.md`; the QA sign-off checks moved to `maintenance.md`. Open questions and decisions are one line each, with detail in `_refs/questions/` and `_refs/decisions/`. `01-process` has no Session Notes; `Active Expansions:` names each expansion's phase, exclusive files and domain templates.
- Adopt and audit are separate files, `adopt.md` and `audit.md`, copied only to adopt and audit projects. `pipeline.md` and `expansions.md` point to them.
- Planning documents carry a card: `file`, `responsibility`, `id`, `type`, `status`, `parent`, `needs`, `provides`, `invariants`, `done-when`, plus type-specific fields. It replaces the deep-module header and the tier rule. Old field to new: `MODULE_ID` and `SYSTEM_CONTEXT` dropped (`id`, `parent` and `responsibility` cover them); `UPSTREAM_DEPENDENCIES`, `connects`, `concerns`, `integrations`, `affects`, `used-by` become `needs` (reverse links are found by search, never written); `DOWNSTREAM_IMPACT`, `children`, `contains` computed; `CORE_SYSTEM_INVARIANTS` becomes `invariants`; `definition-of-done` becomes `done-when`; `emits` and `config` are folded into `provides` and the body; `sequence` stays in the body; `provided-by` becomes a `needs` on an integration; `status: deprecated` becomes `retired`. Schema in `templates/_index.md`; frontmatter rules in `maintenance.md` (Frontmatter replaces Frontmatter Tiering).
- New rules: C11 (keep only current information; retire and archive the rest) and D3 (depend on another area only through its contract, `_shared/` documents or milestone summary). Retired planning documents move to `_archives/units/`.
- `.playbook/.version` records the template version and a hash per file as scaffolded.
- Example concerns (auth, error-handling, logging) are no longer copied into projects; concerns are created when a task needs one.
- `04-progress.md` is scaffolded with one `Completed` line instead of an `In Progress` entry.
- Audit classify verdicts are D-nn decisions in the kit (`02-exploration.md` + `_refs/decisions/`). The separate `docs/rewrite/decision-record.md` template is not shipped. Audit projects still get `system-map.md` and `risk-register.md`.
