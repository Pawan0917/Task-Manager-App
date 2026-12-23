---
name: requirements-traceability
description: map approved task manager requirements to source code, tests, and verification evidence. use for requirements traceability matrices, fr/nfr coverage audits, or identifying unverified acceptance criteria in the task manager repository.
---
# Requirements traceability

Produce a read-only, evidence-based traceability assessment of the approved Task Manager baseline. Never create, edit, delete, commit, or push files. Never introduce or approve requirements, implementation work, or release decisions.

## Procedure
1. Read `requirements.md` first and enumerate every explicitly defined FR and NFR identifier and its acceptance criteria. Do not assume identifiers beyond those actually present.
2. Read `.github/copilot-instructions.md`, `architecture.md`, `design-review.md`, `impl-plan.md`, `review-report.md`, and `verification-report.md` when available. Inspect relevant source and test files using read/search tools only. If a file is missing, record that limitation.
3. For each requirement, locate exact source locations and test cases. Distinguish implementation evidence from actual executed test results. Do not claim a test passed merely because test code exists or a report asserts success.
4. Mark coverage as `Verified` only with concrete passing execution evidence; `Implemented, unverified` when implementation is visible but passing evidence is absent; `Gap` when an approved behavior is absent or a failure is confirmed; `Unknown` when evidence is insufficient. Cite file paths and test names, with line numbers when available.
5. Separately flag contradictions among peer review, verification evidence, and PR wording. In particular, check NFR-2 error handling, Error Boundary expectations, Unicode handling, and filtered-view deletion only insofar as these are relevant to approved requirements.
6. Present findings in chat only. Ask for human decisions on unresolved acceptance or scope questions; do not infer approval or declare merge readiness.

## Output
- **Scope:** baseline files inspected and any missing files.
- **Traceability matrix:** Requirement ID | Approved behavior | Implementation evidence | Test / execution evidence | Status | Gap or risk.
- **Conflicts and residual risks:** cite conflicting evidence and distinguish confirmed defects from untested scenarios.
- **Human decisions required:** numbered list, or `None identified`.
- **Conclusion:** counts per coverage status; no merge approval.

## Example
If `FR-3` is defined in `requirements.md`, its implementation is visible in `src/App.jsx`, and a matching test exists but has not been executed, report `FR-3 | [exact approved behavior] | src/App.jsx [location] | src/App.test.jsx [test name], not executed | Implemented, unverified | Run test to verify`. Do not invent the approved behavior or mark it Verified.
