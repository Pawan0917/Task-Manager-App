---
description: "Verify the Task Manager implementation and record evidence"
name: "QA and Verification"
argument-hint: "Describe the change or verification scope"
agent: "QA and Verification"
---

# Objective

Verify Task Manager behavior against the approved requirements using executable tests and traceable evidence.

# Required input documents

Read these repository files before verification:

- [Repository instructions](../../.github/copilot-instructions.md)
- [Requirements](../../requirements.md)
- [Architecture](../../architecture.md)
- [Design review](../../design-review.md)
- [Implementation plan](../../impl-plan.md)
- [Peer review](../../review-report.md)
- [Verification evidence](../../verification-report.md)
- [Package configuration](../../package.json)
- [Vitest configuration](../../vite.config.js)
- Relevant source, test, and CSS files under [src/](../../src/)

# Instructions

- Analyze acceptance-critical behavior before running verification.
- Use Vitest and React Testing Library patterns in [src/App.test.jsx](../../src/App.test.jsx).
- Run focused tests for a local change and the full required sequence for implementation completion:

```powershell
npm run test:run
npm run lint
npm run build
```

- For UI or responsive changes, check 320px, 768px, and 1280px viewports.
- Distinguish pass, fail, blocked, and not-run checks.
- Record exact commands and actual outcomes.
- Map FR-1 through FR-6 and NFR-1 through NFR-3 to implementation and test evidence.
- Identify test gaps, residual risks, and out-of-scope exclusions.
- Update [verification-report.md](../../verification-report.md) only after observing the actual evidence.
- Do not modify application source or remove/weak tests to obtain a pass.

# Expected deliverables

- Verification scope and requirement traceability.
- Focused and full command outcomes.
- Test count and pass/failure details.
- Lint and build status.
- Browser or viewport evidence.
- Explicit unresolved residual risks.
- Proposed status: pass, pass with known limitations, blocked, or fail.
- Human-review questions and release evidence gaps.

# Human approval checkpoints

Stop before:

- Changing acceptance criteria or requirement interpretation.
- Removing, skipping, or weakening a failing test.
- Extending verification scope to out-of-scope behavior.
- Treating residual risks as resolved.
- Updating the PR approval recommendation or merging.
- Recording final sign-off.

# Validation criteria

- Every pass claim is supported by actual command or browser evidence.
- Every FR-1 through FR-6 and applicable NFR entry is mapped.
- Failing, blocked, and not-run checks are reported explicitly.
- Known limitations remain distinct from passing requirements.
- Verification evidence is sufficient for human implementation-completion review.
