---
file: .playbook/[module]/[kebab-case].md
responsibility: [One line, 160 characters or fewer: what this component does]
id: [module]-[kebab-case]
type: component
status: draft
parent: [coordinator id]
needs: []
provides: [One line: what neighbours get from this component]
invariants: []
done-when: [TODO — an observable check]
---

# filename

---

## What It Does

Plain language description of this component's single responsibility.

## Interface

Contract: `docs/contracts/[flow]/[file].md#[section]`

What goes in, what comes out, what rules apply.

## Failure Paths

Every way this component can fail, what it returns, what it leaves behind, what its caller does, and the test that proves it. A component never retries, logs or calls a neighbour unless that is its one named job.

| Where | Condition | Result | Left behind | Caller does | Test |
|---|---|---|---|---|---|
| [function] | [what goes wrong] | [error kind] | [nothing, or what] | [route] | [test name] |

## Side Effects

`none`, or the one effect this component owns (a store, a clock read, a network call) and why it is its single job.

## Detail

_(Edge cases and constraints only. Omit if nothing fits.)_
