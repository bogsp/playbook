---
file: '.playbook/kit/00-guide.md'
responsibility: 'Core guide for Playbook sessions: session workflow, kit budgets and roll-over, task brief.'
ai_instructions: 'Read during Stage 1 setup or when referencing standard session workflows. Kit Budgets is the one definition of budget targets and roll-over.'
archive_rule: 'N/A — living guide.'
---

# Playbook Kit Guide

This guide provides standard workflows for maintaining alignment and executing sessions across Playbook projects.

## Core Workflows

### Session Start

1. Read `.playbook/_index.md` (AI Behavioral Rules).
2. Load project context files listed in `.playbook/_index.md`.
3. Confirm loaded files and await human instruction.

### Session End

1. Log all completed events in `kit/04-progress.md`.
2. Update current phase and status in `kit/01-process.md`.
3. Ensure open tickets in `kit/05-kanban.md` reflect current status.
4. Check budgets and roll over what is due (Kit Budgets, below).

## Kit Budgets

Each kit file declares `max-bytes`, `max-lines` and `line-max` in its frontmatter. They are targets that keep files lean, not hard walls.

- **Over target:** the check warns. Trim when the next task touches the file. Never bend content to fit a number.
- **Roll over** at session end only a file over 1.5 times a target, or one holding finished material (C11). The oldest entries move verbatim to `_archives/`, with one pointer line left behind.
- **`line-max` is advice.** A long line is fine when splitting it loses meaning; put the detail in a linked file.
- The frontmatter values do not change.

### Distill Repeatable Workflows

When proven: if a session just worked out a repeatable multi-step sequence, capture it as an `X` rule, snippet, or skill with: (1) **Trigger** (when to run), (2) **Steps & Gotcha** (order plus the easy-to-miss step), and (3) **Done Shape**.

### Compact Task Brief (Open-Ended or Multi-Part Tasks)

Use this 5-part brief for open-ended, creative, or 3+ step tasks without adding overhead to small edits:

- **Outcome & Quality Bar:** exact goal, why it matters, and what done/good looks like
- **Tools & References:** existing files/tools to use (and whether discovering extras is allowed)
- **Boundaries & Freedom:** non-negotiables vs. where the agent may adjust the plan
- **Self-Check Passes:** checks to run before handing back results
- **Delivery Target:** exact file path, command output, or artifact location

## Prompts & Handoffs

* **Milestone Handoff Packets (Packets A–E):** See `.playbook/kit/_refs/prompts/session-handoff-packets.md`
