---
description: "Synchronize Task Manager documentation with verified implementation and approved requirements"
name: "Documentation Sync"
argument-hint: "Describe the implementation change or documentation synchronization scope"
agent: "agent"
---

# Objective

Analyze the existing Task Manager implementation and verification evidence to identify documentation inconsistencies.

Propose accurate, minimal documentation updates while preserving approved requirements, architecture, and application functionality.

**Human approval is mandatory before applying any documentation changes.**

# Required Input Documents

Read the following repository files when available:

- `.github/copilot-instructions.md`
- `requirements.md`
- `architecture.md`
- `design-review.md`
- `impl-plan.md`
- `review-report.md`
- `verification-report.md`
- `pr-description.md`
- `README.md`
- `src/App.jsx`
- `src/App.test.jsx`
- `package.json`

Inspect additional files only when necessary to establish the actual implementation or verification status.

# Documentation Synchronization Workflow

## 1. Detect Changes and Inconsistencies

- Examine the approved requirements and current implementation.
- Inspect available Git changes when relevant.
- Compare implementation behavior with existing documentation.
- Identify outdated, incomplete, contradictory, or unsupported statements.
- Distinguish confirmed inconsistencies from possible documentation gaps.
- Do not invent requirements or implementation changes.

## 2. Identify Affected Documents

Determine whether any of the following require updates:

| Document | Synchronization Responsibility |
|---|---|
| `requirements.md` | Approved functional and non-functional requirements |
| `architecture.md` | Component responsibilities, state model, and data flow |
| `design-review.md` | Reviewed architecture decisions and accepted risks |
| `impl-plan.md` | Approved implementation sequencing and dependencies |
| `review-report.md` | Code review findings and unresolved issues |
| `verification-report.md` | Verified test outcomes and residual risks |
| `README.md` | Public project behavior, setup, and usage instructions |
| `pr-description.md` | Implementation summary, verification evidence, and approval status |

Do not update a document merely because it exists.

## 3. Propose Documentation Updates

For every confirmed inconsistency, provide:

1. Affected file.
2. Existing statement or section.
3. Evidence demonstrating the inconsistency.
4. Proposed replacement wording.
5. Reason for the correction.
6. Whether human approval is required.

Use exact file references and line numbers when available.

If documentation is already consistent, report that no updates are necessary.

## 4. Human Approval Gate

Before modifying any documentation:

- Present the proposed changes.
- Explain their impact.
- Request explicit human approval.
- Stop and wait for the human decision.

Do not interpret silence or a previous unrelated approval as authorization.

If approval is denied, preserve all existing files and report the blocked status.

## 5. Apply Approved Changes

Only after explicit approval:

- Modify the approved documentation files.
- Preserve existing requirements and architecture decisions.
- Avoid unrelated formatting changes.
- Do not modify application source code or tests.
- Do not introduce new features, dependencies, or scope changes.
- Do not commit, push, create a PR, or merge automatically.

If the approved correction would change requirements or architecture decisions, stop and request the corresponding separate approval.

## 6. Validate Documentation Synchronization

After approved updates:

- Re-read the modified documents.
- Compare updated statements against source code and approved requirements.
- Check consistency with available test and verification evidence.
- Identify any remaining contradictions.
- Report which documents were updated and why.
- Confirm that no application source files were modified.

Do not claim successful synchronization without inspecting the updated documentation.

# Expected Deliverables

Provide a structured report containing:

## Documentation Sync Assessment

- Scope analyzed
- Repository evidence inspected
- Documents requiring updates
- Documents already consistent

## Proposed Documentation Changes

| File | Existing Statement | Proposed Correction | Supporting Evidence | Approval Status |
|---|---|---|---|---|

## Human Approval Required

List the exact documentation changes awaiting approval.

## Synchronization Status

Use one of these classifications:

- **Synchronized:** Documentation consistency verified.
- **Updates proposed:** Corrections identified; awaiting human approval.
- **Blocked:** Required approval denied or essential evidence unavailable.
- **Partially synchronized:** Approved updates completed, but unresolved inconsistencies remain.

# Validation Criteria

- Every proposed correction is supported by repository evidence.
- Approved application scope remains unchanged.
- No documentation changes occur before explicit human approval.
- No source code or tests are modified.
- Verification results are not fabricated.
- Known limitations are not silently removed.
- Documentation changes are validated after approval.
- Final merge approval remains a human decision.

# Initial Verification Scenario

When no implementation change is approved, perform a read-only documentation consistency assessment of the existing Task Manager baseline.

Focus on:

- Approved FR/NFR requirements
- Existing implementation behavior
- Verification evidence
- NFR-2 error-handling limitations
- Differences between code review findings and PR approval wording

Produce proposed documentation corrections only.

Do not modify files unless the human explicitly approves the proposed changes.