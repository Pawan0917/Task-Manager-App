# Task Manager Peer Review Report

## Review Scope

Reviewed:

- `requirements.md`
- `architecture.md`
- `design-review.md`
- `impl-plan.md`
- `src/App.jsx`
- `src/App.css`
- `src/main.jsx`
- `package.json`

## 1. Correctness

### Findings

- **Add task:** The implementation trims titles, rejects empty/whitespace-only titles, rejects titles longer than 100 characters, rejects case-insensitive trimmed duplicates, stores tasks in a React state array, and prepends new tasks. It creates an active task and clears both the input and validation message after success.
- **Display and status:** Each task has `title`, `completed`, `createdAt`, and a unique `id`. Titles and status are visible. Completed tasks are visually distinguished with strike-through text, and Active/Completed text is shown.
- **Completion:** Active tasks expose a Complete button. Completion is one-way because no control or handler changes `completed` back to `false`.
- **Delete:** The delete handler calls `window.confirm` before removing a task. Confirmed deletion removes the matching task; cancellation leaves state unchanged.
- **Filters:** All Tasks, Active Tasks, and Completed Tasks are implemented using `activeFilter`, and All Tasks is the initial filter. Derived filtering does not mutate or reorder the task array.
- **Empty states:** All Tasks, Active Tasks, and Completed Tasks each provide a visible no-match message.
- **Responsive presentation:** `src/App.css` is not imported by `main.jsx`, and task UI styling is currently limited to inline styles. The existing stylesheet contains scaffold selectors such as `#center`, `#docs`, and `.hero`, not a Task Manager layout.
- **Deletion feedback:** Confirming with a browser dialog satisfies confirmation behavior, but the review found no try/catch boundary around `window.confirm` itself.
- **Newest-first ordering:** New tasks are prepended. Because existing tasks are not re-sorted after completion or deletion, existing order remains newest first.

- **Risk Level:** Medium
- **Recommendation:** Import and replace the scaffold stylesheet with Task Manager-specific responsive CSS. Define explicit mobile/tablet/desktop breakpoints, enforce wrapping for long titles, and verify there is no horizontal overflow. Add an Error Boundary for unexpected rendering failures. Add a browser-level or component test suite before release.
- **Status:** Needs Improvement

## 2. Security

### Findings

- No secrets, API keys, passwords, tokens, environment variables, or credentials are present in the reviewed source files.
- Task titles are rendered as React text nodes, so they are not interpreted as HTML.
- `dangerouslySetInnerHTML` is not used.
- No browser storage, backend, authentication, or external API is used in the implementation.
- Input is trimmed and length-bounded. Duplicates are checked across the current task array.
- The 100-character rule is based on JavaScript string length, not a code-point-normalized count. This is acceptable for the written requirement, but should be tested explicitly.
- Browser confirmation text is static and not based on task content.

- **Risk Level:** Low
- **Recommendation:** Keep title rendering as text only. If HTML rendering or external persistence is added later, add separate escaping/sanitization and storage validation. Preserve the 100-character rule as a JS `trimmedTitle.length` boundary or document the accepted Unicode semantics. Consider CSP at deployment time once a hosting target exists.
- **Status:** Pass

## 3. Error Handling

### Findings

- Empty titles return a clear validation message.
- Titles over 100 characters return a clear validation message.
- Duplicate titles return a clear validation message across active and completed tasks.
- Validation failures do not mutate task state.
- Input edits clear an existing validation message, avoiding stale feedback.
- Successful creation clears the input and validation message.
- `window.confirm` cancellation prevents deletion, and unavailable `window` in non-browser code also prevents deletion.
- The component does not include an application-level React Error Boundary or a tested fallback UI.
- If `window.confirm` exists but throws, the handler has no local try/catch boundary.
- The implementation assumes every task has a `title` field. This is valid under the current task constructor but not runtime-validated for future state sources.
- There are no automated tests to prove edge-case behavior.

- **Risk Level:** Medium
- **Recommendation:** Add an Error Boundary with a concise fallback and retry/reload action. Wrap browser API usage or centralize it behind a confirmation function that catches unexpected API errors and treats them as cancellation/no-op. Add tests for validation boundaries and confirmation failure/cancellation.
- **Status:** Needs Improvement

## 4. Test Coverage

### Findings

- No `*.test.*` or `*.spec.*` files exist in the workspace.
- `package.json` has no test runner or test scripts.
- The implementation has not yet been proven by automated acceptance tests.

### Happy-path tests

- Add a valid task and verify it appears first.
- Verify the input is cleared after success.
- Complete an active task and verify status styling and Completed Tasks visibility.
- Confirm deletion and verify removal in All Tasks and the applicable filtered view.
- Cancel deletion and verify the task remains unchanged.
- Switch between All, Active, and Completed filters.
- Verify the empty states for each filter.
- Refresh the page and verify React state is cleared and All Tasks is selected.

### Edge-case tests

- Empty title.
- Whitespace-only title.
- Leading/trailing whitespace storage.
- Exactly 100 characters.
- 101 characters.
- Duplicate exact case.
- Duplicate mixed-case title.
- Duplicate with surrounding whitespace.
- Duplicate against both active and completed tasks.
- Rapid sequential submissions.
- Multiple completed tasks and active tasks.
- Deleting the only task.
- Deleting in a filtered view.
- Canceling deletion for active and completed tasks.
- No reopening control or handler for completed tasks.
- Long unbroken and Unicode task titles.
- 320px, 768px, and 1280px layout widths.

- **Risk Level:** High
- **Recommendation:** Add Vitest and React Testing Library, plus test scripts. Add focused utility/component tests for validation and state transitions. Add a browser test or repeatable manual acceptance script for confirmation, responsive behavior, and refresh lifetime.
- **Status:** Needs Improvement

## 5. Code Clarity

### Findings

- Function names `normalizeTitle`, `validateTaskTitle`, `createTaskId`, `addTask`, `completeTask`, `deleteTask`, and `handleTaskNameChange` are descriptive and easy to identify.
- Task fields are clear: `id`, `title`, `completed`, and `createdAt`.
- The data flow is easy to follow in a single component.
- `App.jsx` combines validation, ID creation, state mutation, filtering, and presentation. This is acceptable for the current scope but will become harder to maintain as features grow.
- The nested ternary used to calculate `emptyMessage` is readable, but a filter-label map or `switch` would be clearer.
- The JSX list indentation inside the ternary can be formatted consistently.
- The inline styles obscure some layout intent and do not connect to responsive CSS contracts.
- `App.css` is not used, and it contains unrelated scaffold CSS that could confuse maintainers.

- **Risk Level:** Low
- **Recommendation:** Format the list block consistently and move layout styles into `App.css` or a dedicated task stylesheet. If component size grows, extract `TaskForm`, `TaskFilters`, `TaskList`, `TaskItem`, and the validation utility as planned in `architecture.md`.
- **Status:** Needs Improvement

## 6. DRY Principle

### Findings

- Duplicate title trimming occurs in `validateTaskTitle` and `normalizeTitle`, though this is centralized enough to remain understandable.
- `normalizeTitle` trims again for task titles that are already trimmed.
- Filter labels and filter values are repeated in JSX buttons and filter conditionals.
- The empty-state ternary repeats filter value comparisons.
- Task rendering uses one shared map for all filters rather than separate implementations.
- State mutation logic is generally separate by operation.
- No duplicated add/delete workflows exist outside `App`.

- **Risk Level:** Low
- **Recommendation:** Normalize each title once at the validation boundary and define filter constants plus labels in one location. Centralize filtered-task and empty-state derivation in small pure helpers or constants. This is a maintainability improvement, not a runtime defect.
- **Status:** Needs Improvement

## 7. Dependency Safety

### Findings

- Runtime dependencies are limited to React and React DOM.
- Development dependencies are limited to Vite, ESLint, JSX React tooling, and support packages.
- There are no third-party UI, state, HTTP, persistence, or confirmation libraries that increase the attack surface or compatibility risk.
- The project has no test dependency currently, despite test requirements in the implementation plan.
- The implementation uses `globalThis.crypto?.randomUUID`, a browser feature that is available only in supported contexts. A timestamp-plus-random fallback is present.
- No dependency source or lockfile concern was identified in the reviewed files.
- Dependency versions in `package.json` are explicit, but the review cannot verify npm advisory status or a lockfile from source alone.

- **Risk Level:** Low
- **Recommendation:** If absent, ensure a lockfile is committed and regenerated consistently. Before release, run `npm audit` and confirm installed lockfile dependencies have no unresolved critical or high advisories. Add a maintained test framework rather than a large UI dependency. Keep confirmation native to avoid an unnecessary modal dependency.
- **Status:** Pass

## Overall Review Conclusion

The implementation passes the core add, validation, completion, deletion, filtering, and session-state behavior required by the functional requirements. It also avoids secrets and unsafe HTML rendering and uses only the small React/Vite dependency surface expected for this project.

The release is **not fully review-ready** because of remaining NFR and verification gaps:

- The Task Manager stylesheet is not imported or aligned with the responsive design requirements.
- There is no unexpected-error fallback for rendering failures.
- Automated test coverage is absent.
- The implementation-plan architecture changes for component extraction and a more explicit verification matrix have not been fully realized.

**Overall Status:** Needs Improvement

The project should add responsive task styles, an Error Boundary, test tooling and acceptance coverage, then rerun lint and production build validation before sign-off.
