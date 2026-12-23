---
description: "Create a dependency-ordered implementation plan for approved Task Manager work"
name: "Implementation Planning"
argument-hint: "Describe the approved change or implementation target"
agent: "Implementation Planning and Development"
---

# Objective

Convert approved requirements and architecture decisions into a small, dependency-ordered implementation plan.

# Required input documents

Read these repository files before responding:

- [Repository instructions](../../.github/copilot-instructions.md)
- [Requirements](../../requirements.md)
- [Architecture](../../architecture.md)
- [Design review](../../design-review.md)
- [Implementation plan](../../impl-plan.md)
- [Peer review](../../review-report.md)
- [Verification evidence](../../verification-report.md)
- [Pull request summary](../../pr-description.md)
- Relevant source and test files under [src/](../../src/)

# Instructions

- Establish the approved requirements and architecture baseline first.
- Identify the smallest controlling code path and a discriminating verification check.
- Produce dependency-ordered tasks with clear inputs, outputs, and affected files.
- Separate completed work from remaining work.
- Include focused tests, lint, build, and responsive verification where applicable.
- Preserve immutable array updates and functional state updates.
- Do not add scope outside the initial release.
- Do not edit application or report files unless the human explicitly approves implementation or [impl-plan.md](../../impl-plan.md) updates.

# Expected deliverables

- Current completed-task assessment.
- Remaining implementation gaps.
- Dependency-ordered task breakdown.
- Priority order and parallel-work opportunities.
- Requirement and architecture traceability.
- Test and verification tasks.
- Known residual risks.
- Exact human approval checkpoints.

# Human approval checkpoints

Stop before:

- Changing requirements or architecture.
- Adding or removing dependencies.
- Introducing persistence, authentication, routing, backend behavior, or new product scope.
- Performing destructive or broadly sweeping changes.
- Removing or weakening existing tests.
- Changing release or PR wording.

# Validation criteria

- Every task maps to FR-1 through FR-6 or NFR-1 through NFR-3 when applicable.
- Dependencies are explicit and no task starts before its prerequisites.
- The plan minimizes source changes and preserves existing behavior.
- Verification includes tests, lint, build, and viewport checks where relevant.
- Out-of-scope enhancements are listed only as deferred work.
