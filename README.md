---
file: 'README.md'
responsibility: 'The Playbook repository front page: what Playbook is, project structure, and getting started guides.'
ai_instructions: 'Not an AI entry point. A project built with Playbook starts at its own .playbook/_index.md.'
archive_rule: 'N/A — living document, keep current with the actual ways to start.'
owner: playbook
---

# Playbook

> **Context-First Scaffolding for AI-Assisted Work**

Playbook keeps AI-assisted projects moving without heavy setup or context drift. By keeping clear Markdown state, rules, and templates inside your repository, any AI assistant—in any tool—can pick up where work left off and stay focused on execution.

It supports **Software Development**, **Technical Writing**, **Media Production**, and **Manufacturing**, with optional on-demand reference lookups from [`bogsp/playbook`](https://github.com/bogsp/playbook).

---

## Getting Started

### Browser / ZIP Downloads (`bogsp.github.io/playbook`)
If you prefer a browser entry point or direct bundle downloads:
1. Open the **[Playbook Hub](https://bogsp.github.io/playbook/)**.
2. Pick your domain kit (Software, Writing, Production, or Manufacturing) and download the bundle.
3. Extract `.playbook/` into your project root and point your AI assistant to `.playbook/_index.md`.

### CLI (`create-playbook`)
Scaffold, inspect, update, or validate a Playbook project from the terminal:

- Interactive setup: `pnpm dlx create-playbook` or `npx create-playbook`
- Scaffold into current folder: `npx create-playbook .`
- Validate project kit & rules: `npx create-playbook check .`
- Update existing scaffold: `npx create-playbook update --dry-run`

See [`packages/create-playbook/README.md`](packages/create-playbook/README.md) for full CLI commands and options.

### Claude Skill & AI Assistants
1. Install or reference [`packages/playbook-skill/SKILL.md`](packages/playbook-skill/SKILL.md) (or point your AI assistant directly to `.playbook/_index.md` in an initialized repo).
2. Ask your assistant to set up or continue work in the current directory.
3. Let the assistant handle routine state updates in `.playbook/kit/` while you stay focused on decisions and deliverables.

See [`packages/playbook-skill/README.md`](packages/playbook-skill/README.md) for installation and build details.

---

## How Playbook Works

1. **Start at `.playbook/_index.md`:** AI sessions read `.playbook/_index.md` first, then load only the kit files or references needed for the current task.
2. **Keep state in `.playbook/kit/`:** Active state (`01-process.md`), decisions/notes (`02-exploration.md`), execution (`03-execution.md`), progress (`04-progress.md`), kanban (`05-kanban.md`), and QA (`06-qa.md`) stay close to the repo.
3. **Enforce structure deterministically:** Run `create-playbook check .` locally and in CI to catch structural drift, budget overruns, and duplicate facts.

---

## Workspace Structure

| Path | Description |
|---|---|
| [`.playbook/`](.playbook/README.md) | This repository's active Playbook entry, rules, and kit state |
| [`playbook/`](playbook/.playbook/README.md) | Canonical template sources for `.playbook/` and `docs/` |
| [`packages/create-playbook/`](packages/create-playbook/README.md) | CLI scaffolding, check, and update package |
| [`packages/playbook-skill/`](packages/playbook-skill/README.md) | Claude Skill definition and template asset builder |
| [`packages/playbook-software-library/`](packages/playbook-software-library/README.md) | Reusable software concerns, integrations, and solutions |
| [`docs/`](docs/) | Hub page (`https://bogsp.github.io/playbook/`), ZIP bundles, and protocol guides |

---

## Local Development

- **Prerequisites:** Node.js `>=18.0.0` and `pnpm`
- **Install dependencies:** `pnpm install`
- **Build templates & bundles:** `pnpm build`
- **Check drift & tests:** `pnpm check:drift && pnpm test`

---

## Links & License

- **Live Hub:** [bogsp.github.io/playbook](https://bogsp.github.io/playbook/)
- **Repository:** [github.com/bogsp/playbook](https://github.com/bogsp/playbook)
- **License:** [MIT](LICENSE)
