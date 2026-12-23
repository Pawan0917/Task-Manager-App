---
description: "Analyze or update Task Manager requirements without changing approved scope"
name: "Requirements Analysis"
argument-hint: "Describe the requested product or scope change"
agent: "Requirements Analysis"
---

# Objective

Analyze a product request against the Task Manager baseline and produce testable requirement changes for human approval.

# Required input documents

Read these repository files before responding:

- [Repository instructions](../../.github/copilot-instructions.md)
- [Requirements](../../requirements.md)
- [Architecture](../../architecture.md)
- [Design review](../../design-review.md)
- [Implementation plan](../../impl-plan.md)
- [Peer review](../../review-report.md)
- [Verification evidence](../../verification-report.md)

For a scoped change, inspect only the directly affected source and test files needed to confirm existing behavior.

# Instructions

- Preserve the initial-release scope and do not infer features that conflict with existing documents.
- Keep user accounts, persistence, editing, reopened tasks, due dates, priorities, reminders, backend integration, and advanced sorting out of scope unless explicitly approved.
- Identify functional or non-functional changes and map them to FR-1 through FR-6 or NFR-1 through NFR-3.
- Define observable acceptance criteria and test evidence for every new or changed requirement.
- Separate confirmed facts, assumptions, dependencies, conflicts, and unresolved questions.
- Keep implementation detail in architecture and planning documents rather than requirements.
- Do not present a requirement as approved.
- Do not edit files unless the user explicitly approves a requirements change and asks for the edit.
- If editing is approved, update [requirements.md](../../requirements.md) only; do not regenerate unrelated documents.

# Expected deliverables

- Concise requirements-analysis summary.
- Proposed FR or NFR additions or updates, if needed.
- Acceptance criteria and traceability entries.
- Assumptions and dependencies.
- Explicit out-of-scope confirmation.
- Conflicts or ambiguities requiring a decision.
- Exact wording proposed for [requirements.md](../../requirements.md).
- Recommendation for architecture, implementation, review, or QA follow-up.

# Human approval checkpoints

Stop before:

- Changing existing requirements or acceptance criteria.
- Adding scope outside the initial release.
- Resolving ambiguities that materially change behavior or architecture.
- Marking deferred work as in scope.
- Recording a requirement as complete without verification evidence.

Present the exact proposed wording and the impact of each change.

# Validation criteria

- Every proposed behavior has a traceable FR or NFR identifier or is documented as not yet in scope.
- Acceptance criteria are observable and testable.
- Existing out-of-scope items remain excluded.
- No implementation or architectural decision is silently promoted to a requirement.
- The deliverable is internally consistent with [requirements.md](../../requirements.md).
