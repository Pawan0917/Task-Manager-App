---
description: "Draft or review a Task Manager pull request after implementation evidence is complete"
name: "Pull Request"
argument-hint: "Specify the PR scope or changes to summarize"
agent: "agent"
---

# Objective

Draft or review a concise, evidence-based pull request summary without claiming merge readiness or approval.

# Required input documents

Read these repository files before drafting:

- [Repository instructions](../../.github/copilot-instructions.md)
- [Requirements](../../requirements.md)
- [Architecture](../../architecture.md)
- [Design review](../../design-review.md)
- [Implementation plan](../../impl-plan.md)
- [Peer review](../../review-report.md)
- [Verification evidence](../../verification-report.md)
- [Current PR description](../../pr-description.md)
- Relevant source, test, CSS, package, and configuration files

# Instructions

- Summarize only behavior supported by implementation and verification evidence.
- Map changes to FR-1 through FR-6 and applicable NFR-1 through NFR-3 requirements.
- Include test, lint, build, and browser evidence exactly as recorded.
- Preserve the repository's single-user React local-state scope.
- Explicitly list out-of-scope functionality and known limitations.
- Distinguish PR draft status from human merge approval.
- Do not invent screenshots, test counts, command results, or verification evidence.
- Do not update [pr-description.md](../../pr-description.md) until implementation, tests, lint, build, and review evidence are complete.
- Do not approve or merge the pull request.

# Expected deliverables

- Concise PR summary.
- Changes made.
- Requirement and architecture traceability.
- Test evidence and command outcomes.
- Known limitations and residual risks.
- Reviewer checklist.
- Changelog entry, if requested.
- Proposed final approval wording that clearly requires human acceptance.

# Human approval checkpoints

Stop before:

- Updating PR wording that would alter scope or approval recommendation.
- Treating known residual risks as resolved.
- Changing a final approval recommendation.
- Committing or merging.

Present the exact evidence summary and the exact merge decision requested from the human.

# Validation criteria

- Every implementation claim is traceable to source or verification evidence.
- Test counts and command outcomes match [verification-report.md](../../verification-report.md).
- Known limitations are retained and not silently removed.
- Out-of-scope features are not described as implemented.
- The wording does not claim approval, merge readiness, or final sign-off unless a human reviewer has accepted the evidence.
