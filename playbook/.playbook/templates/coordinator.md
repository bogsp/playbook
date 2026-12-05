---
file: .playbook/[module]/[kebab-case].md
responsibility: [One line, 160 characters or fewer: what this coordinator sequences]
id: [module]-[kebab-case]
type: coordinator
status: draft
parent: [structure id]
needs: []
provides: [One line: the outcome this coordinator delivers]
invariants: []
done-when: [TODO — an observable check]
---

# filename

---

## What It Does

Plain language — what this coordinates and what it produces. A coordinator only decides and routes; pieces do the work and do not call each other.

## Sequence

References: `docs/flows/[flow-file].md` + `docs/contracts/[contract-file].md`

```
1. [piece].[action](input)
   → ok: [Result] → continue to 2
   → err: [Error] → [what happens]
```

```
2. [piece].[action](result)
   → ok: [Result] → [outcome]
   → err: [Error] → [what happens]
```

## Roads

The independent paths of work this coordinator joins. A failure on one road never changes another.

## Events and Actions

The coordinator decides; an executor outside it acts. It is a function `step(state, event) -> (state, actions)` with no input or output of its own.

| Event | Comes from | Carries | Coordinator orders |
|---|---|---|---|
| [event] | [piece] | [data] | [action] |

## Failure Routing

| Failure | Raised by | Route | State left |
|---|---|---|---|
| [failure] | [piece] | [what the coordinator orders: cancel, retry with a limit, emit, continue other roads] | [nothing, or what] |

Every ticket or resource opened is completed or cancelled on every path.

## Side-Effect Ledger

| What | Who may change it | How |
|---|---|---|
| [state, store, log, ticket] | [one owner] | [action] |

## Detail

_(Optional — concurrency, timeouts, constraints. Omit if nothing fits.)_

## Pieces to Define

_(Remove once all are active)_

- [ ] [piece-id] — [responsibility]
