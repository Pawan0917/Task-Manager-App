---
description: "Perform an independent severity-ranked Task Manager code review"
name: "Code Review"
argument-hint: "Describe the change, commit, branch, or files to review"
agent: "Code Review"
---

# Objective

Perform an independent review of Task Manager correctness, security, error handling, test adequacy, dependency safety, maintainability, and requirement alignment.

# Required input documents

Read these repository files before responding:

- [Repository instructions](../../.github/copilot-instructions.md)
- [Requirements](../../requirements.md)
- [Architecture](../../architecture.md)
- [Design review](../../design-review.md)
- [Implementation plan](../../impl-plan.md)
- [Peer review](../../review-report.md)
- [Verification evidence](../../verification-report.md)
- Relevant implementation and test files under [src/](../../src/)

# Instructions

- Report findings first, ordered by severity.
- Ground findings in repository file references and line locations.
- Separate confirmed defects from residual risks or assumptions.
- Check FR-1 through FR-6 and NFR-1 through NFR-3.
- Review React state updates, newest-first ordering, validation, confirmation, filtering, empty states, and text-safe rendering.
- Check test adequacy rather than test presence alone.
- Review dependency and browser-API risk.
- Avoid unrelated style commentary and broad refactors.
- Do not modify implementation or resolve findings silently.

# Expected deliverables

- Severity-ranked findings with location, impact, and recommendation.
- Open questions or assumptions.
- Requirement and architecture alignment summary.
- Test-coverage gaps.
- Security and error-handling conclusion.
- Residual-risk statement.
- Review decision: pass, pass with findings, or needs changes.

# Human approval checkpoints

Stop and present findings for human decision when:

- A finding changes requirement interpretation or accepted architecture.
- A defect is destructive or could cause task-data loss.
- A security concern requires scope or dependency changes.
- Review evidence conflicts with verification evidence.
- The final merge recommendation would differ from the implementation team's claim.

Do not approve, merge, or change scope on your own.

# Validation criteria

- Findings are actionable and linked to evidence.
- Severity ranking is consistent and justified.
- The review distinguishes core behavior from future enhancement work.
- No requirement or architecture conflict is left implicit.
- Residual risks and test gaps are explicit.
