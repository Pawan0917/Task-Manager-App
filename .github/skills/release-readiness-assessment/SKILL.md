---
name: release-readiness-assessment
description: assess task manager release readiness using existing code review, verification, and pull request evidence. use when evaluating unresolved release blockers, contradictory approval statements, or human sign-off requirements before a merge.
---
# Release readiness assessment

Produce a read-only, evidence-based release decision briefing for the Task Manager project. Do not modify files, run commands, commit, push, open or update pull requests, approve changes, or declare a release approved. Preserve the approved requirements and scope.

## Procedure
1. Read `requirements.md`, `architecture.md`, `design-review.md`, `review-report.md`, `verification-report.md`, `impl-plan.md`, and `pr-description.md` if present. Read `.github/copilot-instructions.md` for project constraints. Record missing documents rather than assuming their contents.
2. Extract explicit reviewer decisions, severity-ranked defects, test evidence, acceptance criteria, and outstanding human decisions. Cite file names and precise sections or line numbers when available.
3. Separate `Confirmed blocker` (supported failing behavior or explicit unresolved mandatory criterion), `Potential blocker` (unverified risk requiring a decision), `Evidence gap` (missing logs, test results, browser artifacts), and `Resolved` (supported by current evidence). Never promote a reported test pass to an independently verified pass without execution evidence.
4. Compare PR description wording against the latest code review and verification findings. Flag stale or conflicting claims such as 'Approve for merge' when sign-off or NFR-2 acceptance remains unresolved. Do not rewrite the PR.
5. For each open item, identify the specific human decision or evidence required, owner only if explicitly named, and the consequence of proceeding without resolution. Do not invent approvals or assume risk acceptance.
6. Return the assessment in chat only. Treat final approval as `Not recorded` unless a clearly identified authorized human decision is evidenced. Never make the merge decision for the human.

## Output
- **Evidence reviewed:** files, their relevant conclusions, and missing sources.
- **Release decision register:** Item | Classification | Evidence reference | Needed action or human decision.
- **Conflicting claims:** quote brief relevant wording and identify the contradiction.
- **Approval gates:** decisions awaiting explicit human sign-off.
- **Assessment:** `Blocked`, `Pending human decision`, or `Insufficient evidence`, with reasons. These are analytical labels, not merge approvals.

## Example
If `review-report.md` says NFR-2 error handling needs changes but `pr-description.md` says 'Approve for merge', classify the mismatch as `Potential blocker`, cite both files, and request explicit reviewer reconciliation. Do not modify either file or mark the PR approved.
