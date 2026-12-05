# Task Manager Architecture Design Review

## Review scope

This review evaluates `architecture.md` against `requirements.md` and checks whether the proposed React/Vite design is complete enough for implementation and acceptance testing.

**Overall assessment:** The architecture is appropriately lightweight for the initial release, and it covers the core functional flow and requirement traceability. It should be updated before implementation to specify immutable state update rules, exact validation behavior, responsive breakpoints, unexpected-error handling, and acceptance-level verification.

## Findings

### 1. Add operation can lose updates under rapid submissions

- **Category:** Architectural risk
- **Issue:** The architecture recommends immutable array updates but does not explicitly require functional state updates. Its add, complete, and delete descriptions are vulnerable to stale React state if handlers run before a prior render is committed.
- **Impact:** Rapid actions or multiple submissions in the same event sequence can overwrite or lose task changes, violate newest-first ordering, or apply an operation to the wrong state snapshot.
- **Recommendation:** Define task mutations with functional `setTasks(currentTasks => ...)` updates. Validate and create the next task from one consistent state snapshot. Add duplicate and ID checks against the current task state.
- **Decision:** Accepted

### 2. Overlength-title validation lacks an explicit character rule

- **Category:** Missing requirements coverage
- **Issue:** The architecture states 100-character validation, but it does not specify whether character count is based on JavaScript string length or Unicode code points, or how feedback is returned when whitespace is present.
- **Impact:** Ambiguous implementation could reject or accept titles inconsistently, especially for Unicode task titles or titles with leading/trailing whitespace.
- **Recommendation:** Define validation in a pure function: trim first, require at least one non-whitespace character, and validate `trimmedTitle.length <= 100`. Return a named `EMPTY_TITLE`, `TITLE_TOO_LONG`, or `DUPLICATE_TITLE` result and a clear user-facing message.
- **Decision:** Accepted

### 3. `window.confirm` behavior is not included in a robustness boundary

- **Category:** Error handling gaps
- **Issue:** The architecture assumes `window.confirm` succeeds and does not define behavior if confirmation APIs are unavailable, blocked, or throw an exception.
- **Impact:** A browser compatibility or embedded-browser environment may fail deletion or prevent graceful interaction, although this is less likely in standard browsers.
- **Recommendation:** Encapsulate delete confirmation behind a small interaction function. Require confirmation before mutation and treat cancel or unavailable confirmation as a no-op. Keep deletion as the only mutation on a confirmed result.
- **Decision:** Deferred; acceptable for mainstream browsers, but document it as a browser-API boundary.

### 4. No React error boundary or unexpected-render failure strategy

- **Category:** Error handling gaps
- **Issue:** NFR-2 is represented by input validation, but the architecture does not specify handling for unexpected component, rendering, or event-handler errors.
- **Impact:** An unexpected runtime defect could break the full page instead of presenting a graceful fallback or preserving usable state.
- **Recommendation:** Add an application-level React Error Boundary with a concise fallback UI and optional developer-visible error detail. Log errors only if a future logging service is introduced. Do not store or expose task data in logs.
- **Decision:** Accepted

### 5. Task ID generation is not collision-safe

- **Category:** Architectural risk
- **Issue:** The architecture mentions timestamp-based IDs and fallbacks but does not identify the chosen ID strategy or collision behavior.
- **Impact:** Two tasks created in the same timestamp or with a weak random implementation could receive duplicate React keys, causing incorrect rendering or unstable item identity.
- **Recommendation:** Use a collision-resistant browser-native ID strategy, such as `crypto.randomUUID()`, with a simple monotonic fallback for unsupported environments. Verify uniqueness before creating the task. Add a stable key test for duplicate and rapid additions.
- **Decision:** Accepted

### 6. Duplicate checking is not pinned to locale-safe normalization

- **Category:** Missing requirements coverage
- **Issue:** The architecture specifies lowercase comparison but does not describe locale or Unicode behavior. The requirements only require case-insensitive comparison after trimming.
- **Impact:** Inconsistent `toLower`/locale behavior can produce duplicate-check differences across browsers or user input, especially for Unicode titles.
- **Recommendation:** Use a single pure normalization function, `title.trim().toLocaleLowerCase()` or `toLowerCase()` consistently across the app, and document which method is chosen. Unit-test ASCII and Unicode whitespace and representative mixed-case duplicates.
- **Decision:** Accepted

### 7. Filtering and newest-first order need explicit derived-state rules

- **Category:** Missing requirements coverage
- **Issue:** The architecture describes derived filtering and creation-time ordering, but it does not define exactly how list sorting is maintained after state updates or whether `createdAt` is used to sort every render.
- **Impact:** An implementation could preserve array insertion but regress into wrong order after operations or use unstable sort behavior.
- **Recommendation:** Store tasks in newest-first order and derive filtered arrays with `tasks.filter(...)` and no re-sorting of existing entries. Define `createdAt` as a numeric epoch and a tie-breaker for `ID` only if same-millisecond creation must be deterministic.
- **Decision:** Accepted

### 8. All Tasks is not explicit in initial state behavior

- **Category:** Missing requirements coverage
- **Issue:** The state shape names `activeFilter` but the requirement traceability table mentions All Tasks. The architecture does not state the exact initial value or a reset behavior.
- **Impact:** The implementation could open with an incorrect filter or introduce inconsistent filter labels and state values.
- **Recommendation:** Initialize `activeFilter` to `"all"` and centralize filter values and labels in a stable constant or enum. This state must never be stored in task records.
- **Decision:** Accepted

### 9. Security controls rely mostly on React defaults

- **Category:** Security considerations
- **Issue:** The architecture recognizes a client-only task list but does not document React escaping or security boundaries for future integrations.
- **Impact:** User-entered titles are generally rendered safely by React, but future additions such as HTML rendering or persistence could expose injection or data-integrity risks. There is no CSP or deployment hardening plan for a future hosted build.
- **Recommendation:** Keep task titles as text nodes and never use `dangerouslySetInnerHTML`. Add CSP headers at the deployment layer for production builds and disallow external scripts and inline scripts. For the initial release, React escaping and the absence of authentication, backend, or storage are sufficient documented security controls.
- **Decision:** Accepted for text-rendering constraints; Deferred for deployment CSP until a hosting target exists.

### 10. React state is not a scalability layer

- **Category:** Scalability concerns
- **Issue:** All tasks remain in memory and filtering and duplicate checks scan the full task array.
- **Impact:** The implementation is simple for the release but may degrade with a large number of entries and cannot preserve state across refreshes. Memory and linear scan complexity are proportional to task count.
- **Recommendation:** Keep linear filtering and duplicate checks as acceptable for the single-user release. If the task count or feature set grows, introduce a normalized task map, memoized derived views, and an explicit repository/persistence boundary. Do not add pagination unless requirements require it.
- **Decision:** Deferred

### 11. App may become a maintainability bottleneck

- **Category:** Maintainability concerns
- **Issue:** `App` owns all task and UI state and all mutation handlers. The proposed components improve presentation separation but do not define a domain boundary or tests.
- **Impact:** Validation, state transitions, confirmation behavior, and rendering concerns can become tightly coupled, making regression tests difficult and future features costly.
- **Recommendation:** Extract title validation and normalization into `src/utils/taskValidation.js`. Keep event handlers small. Add focused unit tests for validation and duplicate rules, component tests for filters and actions, and a test for cancellation-versus-confirmation deletion.
- **Decision:** Accepted

### 12. No responsive implementation contract or verification matrix

- **Category:** Responsiveness concerns
- **Issue:** The architecture says CSS will use flex, breakpoints, and no fixed width, but it does not define common breakpoints or layout behaviors. It also does not account for long titles and narrow action controls.
- **Impact:** Implementations can meet the vague requirement inconsistently, and long task titles or action groups could overflow or force horizontal scrolling.
- **Recommendation:** Define explicit breakpoints, for example mobile below 640px and tablet from 640px to 1024px. On mobile, use one column, full-width form controls, stacked filter controls, and vertically wrapped task rows. At every width, use `min-width: 0`, `overflow-wrap: anywhere`, and `box-sizing: border-box`. Verify at approximately 320px, 768px, and 1280px widths.
- **Decision:** Accepted

### 13. Validation feedback is stateful but lacks state reset rules

- **Category:** Error handling gaps
- **Issue:** `validationMessage` is described but not how and when it is cleared or updated while typing.
- **Impact:** Stale errors can remain after correcting input, leaving misleading feedback and poor user experience.
- **Recommendation:** Clear the validation message when the user edits the title or after a successful add. Run validation on submit, not after every keystroke. Do not mutate task state on any validation failure.
- **Decision:** Accepted

### 14. No test strategy or acceptance evidence is specified

- **Category:** Maintainability concerns
- **Issue:** The architecture links requirements to implementation behavior but does not identify automated or manual verification for the acceptance summary.
- **Impact:** Correct-looking components may omit duplicate, completion, confirmation, empty-state, or responsive behavior.
- **Recommendation:** Add test cases for empty/whitespace titles, 100-character boundary, 101-character titles, mixed-case duplicates, newest-first insertion, one-way completion, confirmed and canceled deletion, All Tasks default, all filter modes, empty states, and mobile overflow. Use browser-level or component tests plus manual 320px/768px/1280px checks.
- **Decision:** Accepted

### 15. NFR-2 unexpected errors are too vague

- **Category:** Architectural risk
- **Issue:** The requirement traceability states that unexpected UI errors are kept inside normal React behavior, but React does not inherently provide a graceful user fallback.
- **Impact:** `NFR-2` is not independently verifiable and may be implemented inconsistently or omitted entirely.
- **Recommendation:** Replace the vague response with an Error Boundary, guarded event handlers for browser APIs, and a stable fallback state. Define an error fallback as a visible page-level message with an option to retry rendering. Do not add state persistence as part of error recovery.
- **Decision:** Accepted

## Required architecture updates

The following changes should be applied to `architecture.md` before implementation begins:

1. Add explicit initial state values, including `activeFilter: "all"` and `validationMessage: ""`.
2. Replace append-style mutation prose with functional state updates for add, complete, and delete.
3. Specify the exact title-normalization and validation algorithm and its named error results.
4. Select and document the task ID generation strategy and collision rule.
5. Define the delete confirmation API boundary and cancellation behavior.
6. Add React Error Boundary handling and a concise fallback state to the component and data-flow diagrams.
7. Define responsive breakpoints and overflow rules for task titles and controls.
8. Add a verification strategy and acceptance-test mapping for all FR and NFR requirements.
9. Clarify that task order is represented by an ordered array and derived filtering never mutates or re-sorts it.
10. Document that task title text is never inserted as HTML and that production CSP is deferred until a deployment target is selected.

## Deferred items

The following items are intentionally outside the initial scope and remain deferrable:

- Local Storage or backend persistence.
- Editing and reopening tasks.
- Authentication and authorization.
- Advanced sorting, search, pagination, or virtualized rendering.
- Centralized logging and observability.
- Production deployment security policy and CSP until a hosting platform is known.

## Recommended implementation order

1. Define the task state shape, filter constants, ID strategy, and validation utility.
2. Implement functional state mutations and confirmation behavior.
3. Add task form, filter, list, item, and empty-state components.
4. Apply the responsive CSS contract and verify narrow-width overflow.
5. Add Error Boundary and validation feedback lifecycle.
6. Add focused unit/component tests and execute the responsive acceptance matrix.

## Final decision

The architecture is accepted with the required updates listed above. No redesign is needed for the initial release. The current in-memory component model is appropriate for the scope, provided that state mutations, validation, error fallback, responsive behavior, and acceptance tests are made explicit before implementation.
