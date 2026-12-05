---
file: 'docs/contracts/flow-N-[kebab-name].md'
responsibility: '[One line — what behavioral rules this contract locks in for its companion flow]'
ai_instructions: 'Companion to docs/flows/flow-N-[kebab-name].md. Read docs/contracts/global.md before this file — do not repeat global rules here, only extend or specialize them.'
archive_rule: 'N/A — active contract document; archive alongside its companion flow if that path no longer exists.'
id: flow-N-[kebab-name]
type: contract
scope: global
status: draft
companion-flow: 'docs/flows/flow-N-[kebab-name].md'
project: '[Project Name]'
project-type: software | writing | production | manufacturing
domain-vocabulary: '.playbook/vocabulary-[domain]/'
---

# [Flow Name] Rules

---

## Normal Flow

What a successful run looks like — what goes in, what happens, what comes out.

## Failures

Every way this path can go wrong and what happens in each case. For each error kind: condition, result, what is left behind, who handles it.

## Edge Cases

Unusual situations that still have to work correctly.

## Ordering

What must happen before what. Anything that cannot happen at the same time, including concurrency concerns if this project has any.

## Constraints

Rules every implementation must follow without exception.

---

N/A — [reason] — this section was considered and does not apply (a reason is required)
TODO — not yet written; blocks status: active
