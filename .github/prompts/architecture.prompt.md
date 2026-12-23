---
description: "Review or revise the Task Manager architecture for approved requirements"
name: "Architecture Design"
argument-hint: "Describe the architecture question or approved requirement"
agent: "Architecture Design"
---

# Objective

Assess or propose a React/Vite architecture that implements approved requirements while preserving the repository's lightweight local-state design.

# Required input documents

Read these repository files before responding:

- [Repository instructions](../../.github/copilot-instructions.md)
- [Requirements](../../requirements.md)
- [Architecture](../../architecture.md)
- [Design review](../../design-review.md)
- [Implementation plan](../../impl-plan.md)
- [Peer review](../../review-report.md)
- [Verification evidence](../../verification-report.md)
- Relevant source under [src/](../../src/)

# Instructions

- Preserve React 19, JavaScript ES modules, Vite, React DOM, CSS, ESLint, Vitest, and Testing Library.
- Preserve one-source React local state unless an approved requirement changes the architecture.
- Specify component responsibilities, state ownership, immutable updates, filtering, validation, ID generation, confirmation, and error handling.
- Use functional state updates where mutations depend on current task state.
- Keep task titles as text nodes and prohibit `dangerouslySetInnerHTML`.
- Evaluate maintainability, security, responsiveness, testability, and dependency impact.
- Distinguish accepted decisions from deferred enhancements.
- Do not implement application behavior unless implementation is explicitly included in the request.
- Do not edit [architecture.md](../../architecture.md) or [impl-plan.md](../../impl-plan.md) until the human approves the design direction.

# Expected deliverables

- Architecture review or proposed decision record.
- Component and data-flow impact.
- State shape and state-transition rules.
- Requirement-to-architecture traceability.
- Dependency and security assessment.
- Acceptance-test implications.
- Explicit deferred items.
- Proposed edits to [architecture.md](../../architecture.md), and only if relevant, [impl-plan.md](../../impl-plan.md).
- Risks or unresolved decisions requiring human input.

# Human approval checkpoints

Stop before:

- Changing persistence, authentication, routing, state management, or major component boundaries.
- Adding or replacing dependencies.
- Changing the task data model or mutation model.
- Changing destructive behavior or confirmation handling.
- Adding deployment, storage, security, or API boundaries.
- Marking a deferred design item as accepted.

Present the options, repository impact, risks, and one recommended option.

# Validation criteria

- The design satisfies the applicable FR-1 through FR-6 and NFR-1 through NFR-3 requirements.
- Derived filtering uses the same task source and does not duplicate task state.
- Completion remains one-way and deletion remains confirmation-gated.
- The task title remains trimmed and safely rendered as text.
- Any proposed dependency or architectural increase is justified by approved scope.
