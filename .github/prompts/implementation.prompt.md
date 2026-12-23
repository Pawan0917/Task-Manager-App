---
description: "Implement an approved Task Manager change and verify it"
name: "Implementation"
argument-hint: "State the approved requirement and implementation target"
agent: "Implementation Planning and Development"
---

# Objective

Implement the smallest approved React/Vite change and add focused verification evidence.

# Required input documents

Read these repository files before making changes:

- [Repository instructions](../../.github/copilot-instructions.md)
- [Requirements](../../requirements.md)
- [Architecture](../../architecture.md)
- [Design review](../../design-review.md)
- [Implementation plan](../../impl-plan.md)
- [Peer review](../../review-report.md)
- [Verification evidence](../../verification-report.md)
- [Package configuration](../../package.json)

# Instructions

- Before editing, state the approved requirement and architecture baseline used.
- Inspect the controlling source and test paths before changing them.
- Make precise, local changes; do not modify unrelated reports or application areas.
- Preserve the existing task state model and immutable mutation rules.
- Use functional updates for add, complete, and delete operations.
- Trim titles and compare duplicates across active and completed tasks.
- Keep completed tasks non-reopenable and deletion confirmation-gated.
- Render titles only as text and never use `dangerouslySetInnerHTML`.
- Add or update the narrowest relevant Vitest/React Testing Library coverage.
- Run the narrowest relevant test immediately after substantive edits.
- For complete implementation work, run:

```powershell
npm run test:run
npm run lint
npm run build
```

- For responsive changes, verify 320px, 768px, and 1280px viewports.
- Update [verification-report.md](../../verification-report.md) only after actual command and browser evidence exists.
- Do not update [pr-description.md](../../pr-description.md) or claim merge approval.

# Expected deliverables

- Exact source and test files changed.
- Requirement and architecture traceability.
- Focused test results.
- Full test, lint, and build outcomes.
- Browser/viewport evidence for UI changes.
- Known limitations or follow-up risks.
- Concise handoff to Code Review or QA.

# Human approval checkpoints

Stop before:

- Changing requirements or architecture.
- Adding or removing dependencies.
- Introducing persistence, authentication, routing, backend behavior, or out-of-scope features.
- Performing destructive or broad source changes.
- Removing or weakening tests.
- Updating PR wording or claiming release approval.

# Validation criteria

- The approved behavior works and existing behavior remains intact.
- FR-1 through FR-6 and applicable NFRs remain satisfied.
- Tests cover acceptance-critical behavior and any changed edge case.
- Required checks pass or failures are reported explicitly.
- Known limitations remain documented and are not relabeled as completed requirements.
