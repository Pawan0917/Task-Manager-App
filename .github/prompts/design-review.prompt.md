---
description: "Review an architecture against requirements and accepted implementation constraints"
name: "Architecture Design Review"
argument-hint: "Identify the design decision or architecture revision to review"
agent: "Architecture Design"
---

# Objective

Perform a structured design review of the Task Manager architecture and identify confirmed risks, missing decisions, and approved versus deferred enhancements.

# Required input documents

Read these repository files before responding:

- [Repository instructions](../../.github/copilot-instructions.md)
- [Requirements](../../requirements.md)
- [Architecture](../../architecture.md)
- [Design review](../../design-review.md)
- [Implementation plan](../../impl-plan.md)
- [Peer review](../../review-report.md)
- [Verification evidence](../../verification-report.md)
- Relevant source and test files under [src/](../../src/)

# Instructions

- Review the architecture against FR-1 through FR-6 and NFR-1 through NFR-3.
- Review React component structure, state ownership, derived filtering, mutation behavior, and data flow.
- Identify architectural risks, missing requirements coverage, ambiguities, scalability concerns, and error-handling gaps.
- Ground findings in existing files and line references when available.
- Distinguish existing implementation from future enhancements.
- Check whether proposed changes need requirements or architecture approval.
- Do not modify implementation or existing review documents.

# Expected deliverables

- Structured findings ordered by severity or architectural importance.
- For each finding: issue, impact, recommendation, and status.
- Component and state-management assessment.
- Requirement and architecture traceability.
- Existing implementation versus deferred enhancement summary.
- Overall architecture assessment.
- Exact human decisions needed, if any.

# Human approval checkpoints

Stop and request approval when a decision would:

- Add persistence, authentication, routing, backend behavior, or external APIs.
- Change state ownership or the task data model.
- Change component boundaries or introduce dependencies.
- Change destructive behavior or confirmation handling.
- Expand scope beyond the initial release.

# Validation criteria

- Findings are evidence-based and do not infer conflicts with [requirements.md](../../requirements.md).
- All FR-1 through FR-6 entries are explicitly addressed.
- The architecture remains consistent with the approved React/Vite local-state model.
- Deferred items are clearly separated from implemented behavior.
- Recommendations include test and verification implications.
