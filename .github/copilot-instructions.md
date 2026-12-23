# Copilot Repository Instructions

## 1. Project Overview

This repository contains the Task Manager application, a small single-user, client-side task list built for the GitHub Copilot Agentic SDLC Capstone.

The application supports:

- Adding validated task titles
- Viewing tasks newest first
- Completing active tasks one-way
- Confirming task deletion
- Filtering by all, active, or completed status
- Showing filter-specific empty states
- Responsive desktop, tablet, and mobile layouts

Task data is intentionally held in React local state for the lifetime of the current page. Persistence, authentication, editing, reopening completed tasks, due dates, priorities, reminders, and backend integration are outside the current scope.

Treat these repository documents as the source of requirements and implementation intent:

- `requirements.md`: functional and non-functional requirements
- `architecture.md`: approved architecture and state model
- `design-review.md`: design decisions and accepted constraints
- `impl-plan.md`: implementation sequence and task plan
- `review-report.md`: peer-review findings
- `verification-report.md`: verification evidence
- `pr-description.md`: release and approval summary

Do not infer requirements that conflict with these documents.

## 2. Technology Stack

Use the repository's existing technology stack:

- React 19
- JavaScript with ES modules
- Vite 8
- React DOM
- CSS
- ESLint
- Vitest 5
- jsdom
- React Testing Library
- `@testing-library/user-event`

Do not add Redux, routing, UI frameworks, persistence libraries, state libraries, or backend dependencies unless the user approves a corresponding requirement and architecture change.

## 3. Existing Architecture

The application is a component-based single-page application. `src/App.jsx` is the current state owner and directly handles task data, filtering, validation, and interaction handlers.

Keep these state and behavior rules unless a repository-approved refactor changes them:

- `tasks`, `activeFilter`, `taskName` or `taskTitle`, and `validationMessage` are the relevant UI state concepts.
- The task record shape is `id`, `title`, `completed`, and `createdAt`.
- Tasks are stored newest first by prepending successful additions.
- Use immutable array updates for add, complete, and delete operations.
- Derive All, Active, and Completed views from the same task array.
- Trim task titles before validation and storage.
- Compare duplicates after trimming and case-insensitive normalization across active and completed tasks.
- Reject empty or whitespace-only titles.
- Reject titles longer than 100 characters.
- Complete tasks only by setting `completed` to `true`; do not provide reopen behavior.
- Require confirmation before deletion.
- Treat browser-local state as page-session state and do not add storage without approval.
- Render task titles as text. Never use `dangerouslySetInnerHTML`.

The architecture is intentionally small. Component extraction should follow the folder structure and responsibilities described in `architecture.md` rather than introducing a larger framework or abstraction.

## 4. Coding Conventions

- Keep changes minimal and focused on the requested requirement.
- Follow existing JavaScript, JSX, CSS, and formatting patterns.
- Use descriptive function and component names.
- Prefer focused pure helpers for validation, filtering, IDs, and other independently testable behavior.
- Use functional state updates when the result depends on the current state.
- Keep validation feedback clear and visible.
- Use semantic labels and accessible control state, including `aria-pressed` for filter controls where applicable.
- Preserve keyboard operation and existing accessible names.
- Prevent long task titles and controls from causing horizontal overflow.
- Do not add application behavior outside the approved scope.
- Do not change unrelated reports, configuration, dependencies, or source files.
- Remove only implementation defects or generated files caused by the requested change.

When modifying application code, add or update the narrowest relevant tests in `src/App.test.jsx` or a well-located sibling test file.

## 5. Requirements Traceability

Every functional or non-functional change must be traceable to an existing requirement or to a newly approved requirement.

- Map changed behavior to `FR-1` through `FR-6` or `NFR-1` through `NFR-3` when applicable.
- Update `requirements.md` before implementation when the approved scope changes.
- Update `architecture.md` for architecture or state-model changes.
- Update `impl-plan.md` for implementation sequencing or newly discovered work.
- Add or update test evidence for acceptance-critical behavior.
- Update `verification-report.md` after verification is complete.
- Update `pr-description.md` only after implementation, tests, lint, build, and review evidence are available.

Do not claim that an out-of-scope feature is implemented or that a requirement passes without direct verification.

## 6. Testing Framework

Use Vitest and React Testing Library for automated component behavior tests.

Follow the existing test patterns:

- Render `App` through React Testing Library.
- Query by accessible names and roles when practical.
- Use `@testing-library/user-event` for user interactions.
- Mock `window.confirm` only for confirmation behavior tests.
- Clean up between tests and restore mocks.
- Use jsdom through `vite.config.js` and `src/test/setup.js`.

Acceptance-critical coverage should include:

- Title trimming and validation boundaries
- Empty and whitespace-only titles
- Exact 100-character and 101-character behavior
- Case-insensitive trimmed duplicate detection
- Newest-first ordering
- Active and completed task states
- Confirmed and canceled deletion
- All, Active, and Completed filters
- Filter-specific empty states
- Validation-feedback clearing
- One-way completion
- Responsive no-overflow behavior when layout work is involved

## 7. Required Checks

Before presenting implementation as complete, run all applicable repository checks:

```powershell
npm run test:run
npm run lint
npm run build
```

For UI or responsive changes, also perform a repeatable browser or viewport check at representative widths such as 320px, 768px, and 1280px. Record browser verification evidence when available.

Do not skip a failing check or describe it as passing. Diagnose and fix defects attributable to the requested change, then rerun the focused check and the required verification sequence.

Known residual risks or follow-up work must be documented clearly. They must not be silently changed into completed requirements.

## 8. Human-in-the-Loop Approval Checkpoints

A human must approve the following checkpoints:

1. Requirement or scope changes before implementation
2. Architecture decisions that alter state, persistence, security, components, or dependencies
3. Destructive or irreversible application behavior
4. Dependency or package changes
5. Implementation completion before merge or release
6. PR wording and final approval recommendation

Before an approval checkpoint, provide a concise summary of:

- Files and behavior changed
- Requirements and architecture affected
- Test, lint, and build results
- Residual risks or known limitations
- The exact decision requested from the human reviewer

Do not claim approval, merge readiness, or final sign-off after an agent's own verification unless the evidence is complete and a human reviewer has accepted it.

## 9. Agentic SDLC Workflow

Use this repository-based workflow for implementation work:

1. Read requirements and the relevant architecture sections.
2. Identify the smallest controllable code path and a discriminating check.
3. Make a local hypothesis about the root cause or intended behavior.
4. Produce or update an implementation plan for multi-step work.
5. Inspect existing tests and code before editing.
6. Make the smallest scoped change consistent with the architecture.
7. Run a focused test, lint check, build, or behavior check immediately after the change.
8. Add or update regression coverage.
9. Run the complete required verification sequence.
10. Perform a requirement traceability review.
11. Document evidence and limitations.
12. Stop before merge or release for human approval.

For review work:

- Report findings first, ordered by severity
- Ground findings in file and line references
- Distinguish confirmed defects from residual risks
- Summaries come after findings
- Do not rewrite unrelated code

For debugging work:

- Prefer a failing test or reproducible behavior
- Explain the controlling code path
- Apply a root-cause fix before broad cleanup
- Re-run the narrow failing check before expanding scope

## 10. Documentation Standards

Documentation changes must remain concise, factual, and consistent with verified repository state.

When updating project documents:

- Preserve the requirements, architecture, plan, evidence, and PR separation
- Record actual commands and outcomes
- Include test counts when available
- Distinguish implemented behavior from known limitations
- Avoid claims not supported by tests or browser evidence
- Keep Mermaid diagrams accurate only if architecture changes affect component or data flow
- Update the README only when public setup or project behavior changes

The repository reports are evidence artifacts, not substitutes for persistent repository instructions or automated checks.

## 11. Future Chat Behavior

These instructions should cause Copilot to:

- Start with `requirements.md`, `architecture.md`, and the relevant implementation surface
- Preserve the single-user React local-state architecture unless explicitly changed
- Respect the documented scope and avoid unsolicited features
- Trace work to requirements and test evidence
- Use existing Vitest, Testing Library, ESLint, and Vite conventions
- Run and report lint, test, and build results
- Surface human approval needs instead of autonomously claiming release approval
- Keep documentation synchronized with actual implementation and verification status
- Minimize changes to application source and avoid unrelated cleanup
