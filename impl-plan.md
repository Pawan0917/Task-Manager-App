# Task Manager Implementation Plan

## Purpose

This plan converts `requirements.md`, `architecture.md`, and `design-review.md` into dependency-ordered implementation work. It covers the initial React and Vite release only. Persistence, authentication, task editing, reopening completed tasks, metadata, notifications, backend integration, and advanced sorting remain out of scope.

## Implementation rules

Before feature implementation begins:

- Treat `tasks` as immutable React state.
- Use functional `setTasks` updates for add, complete, and delete operations.
- Initialize `activeFilter` to `"all"` and `validationMessage` to `""`.
- Store the ordered task array newest first.
- Derive filtered arrays without mutating or re-sorting `tasks`.
- Trim titles before validation and storage.
- Use case-insensitive, trimmed duplicate comparison across active and completed tasks.
- Render titles as text; never use `dangerouslySetInnerHTML`.
- No task data should be written to Local Storage or an external service.

## 1. Development Phase Plan

### Phase 1: Foundation and domain rules

Establish the state model, constants, title validation, ID strategy, and test tooling. Complete these before building components so the UI depends on stable behavior.

### Phase 2: State and interaction implementation

Implement task creation, completion, deletion confirmation, filtering, and newest-first ordering in `App` or an extracted task-state abstraction.

### Phase 3: Component implementation

Create focused form, filter, list, item, and error-fallback components and connect them to state handlers.

### Phase 4: Responsive styling

Replace scaffold styles with a desktop, tablet, and mobile layout that prevents horizontal overflow and keeps controls usable.

### Phase 5: Verification and release checks

Run unit, component, build, lint, responsive, and manual acceptance tests. Fix only defects attributable to this implementation.

## 2. Task plan

### TM-01: Clarify architecture decisions

- **Description:** Update `architecture.md` with the review decisions: initial state values, functional mutation rules, exact validation algorithm, ID strategy, confirmation boundary, Error Boundary, responsive breakpoints, test strategy, and safe text rendering.
- **Priority:** High
- **Dependencies:** Review of `requirements.md`, `architecture.md`, and `design-review.md`
- **Expected Output:** `architecture.md` contains implementation-level details that remove the accepted ambiguities from the design review.

### TM-02: Create task data types and constants

- **Description:** Define constants and JSDoc types for task records, filter values, and validation result codes. The task record should include `id`, trimmed `title`, `completed`, and numeric `createdAt`. Define `"all"`, `"active"`, and `"completed"` filter values and a filter-to-label mapping.
- **Priority:** High
- **Dependencies:** TM-01
- **Expected Output:** Stable constants and state conventions are available to components and tests.

### TM-03: Implement title validation utility

- **Description:** Create `src/utils/taskValidation.js`. Trim input first. Return a required-title error for whitespace-only titles, a length error when the trimmed title exceeds 100 characters, and a duplicate error for a case-insensitive match against existing tasks. Use a shared normalization function for both duplicate checks and stored titles.
- **Priority:** High
- **Dependencies:** TM-02
- **Expected Output:** A pure validation function returns named codes and a trimmed title without mutating task state.

### TM-04: Implement unique task ID generation

- **Description:** Create an ID helper using `crypto.randomUUID()` where available, with a collision-safe fallback based on a monotonic counter plus timestamp. Before adding a task, verify the generated ID is not already present in the current task array.
- **Priority:** High
- **Dependencies:** TM-02
- **Expected Output:** A helper produces unique string IDs and does not collide during rapid task creation.

### TM-05: Configure testing dependencies and scripts

- **Description:** Add Vitest, React Testing Library, and a browser-compatible test environment. Add `test` and `test:run` scripts to `package.json`. Configure the test environment and cleanup behavior in a project config or setup file.
- **Priority:** High
- **Dependencies:** TM-01
- **Expected Output:** Developers can run focused unit and component tests with `npm run test:run`.

### TM-06: Add domain utility tests

- **Description:** Test empty titles, whitespace-only titles, 100-character titles, 101-character titles, trimmed display titles, mixed-case duplicates, trimmed duplicates, active/completed duplicate uniqueness, and Unicode representative input.
- **Priority:** High
- **Dependencies:** TM-03, TM-04, TM-05
- **Expected Output:** Utility tests prove the FR-1 validation contract before UI work is considered complete.

### TM-07: Replace scaffold state in `App`

- **Description:** Initialize `tasks`, `activeFilter`, `taskTitle`, and `validationMessage` state. Create immutable functional handlers for add, complete, delete, and filter selection. Keep All Tasks selected initially. Render no separate task copies per filter.
- **Priority:** High
- **Dependencies:** TM-02, TM-03, TM-04
- **Expected Output:** `App` owns one task state source and provides handlers that satisfy state-transition rules.

### TM-08: Implement task creation handler

- **Description:** Submit the title to validation against the current task array. On failure, set a clear validation message and do not change task state. On success, create an active task with a unique ID and `createdAt`, prepend it to the array through a functional state update, clear the input, and clear the validation message.
- **Priority:** High
- **Dependencies:** TM-06, TM-07
- **Expected Output:** Valid tasks appear at the top; invalid and duplicate tasks do not create entries.

### TM-09: Implement completion handler

- **Description:** Find the requested task in the current task array and set only that task's `completed` field to `true`. Never expose or execute a reopen operation for completed tasks.
- **Priority:** High
- **Dependencies:** TM-07
- **Expected Output:** Active tasks can become completed once, preserving array position and other task fields.

### TM-10: Implement confirmed deletion handler

- **Description:** Wrap `window.confirm` in a small function or handler boundary. Request confirmation for delete actions. On confirmation, remove only the matching ID using a functional state update. On cancellation or unavailable confirmation, return without changing state.
- **Priority:** High
- **Dependencies:** TM-07
- **Expected Output:** Delete remains conditional on confirmation and affects all filtered views consistently.

### TM-11: Implement derived filtering

- **Description:** Create a pure filter helper or `App` selector that returns all tasks, active tasks, or completed tasks from the same ordered array. Do not mutate or clone-filter tasks by storing separate collections.
- **Priority:** High
- **Dependencies:** TM-07
- **Expected Output:** Every filter derives the correct view while preserving newest-first order.

### TM-12: Create `TaskForm`

- **Description:** Add an associated label or accessible title input, submit button, controlled input, Enter-key submission, and validation-message region. Clear errors when the user edits the title or after successful creation.
- **Priority:** High
- **Dependencies:** TM-08
- **Expected Output:** A usable form submits valid titles and displays clear validation feedback.

### TM-13: Create `TaskFilters`

- **Description:** Render All Tasks, Active Tasks, and Completed Tasks as controls that communicate the selected value. Initialize All Tasks as active and send filter changes to `App`.
- **Priority:** High
- **Dependencies:** TM-11
- **Expected Output:** Selected filter state is visible and switching filters updates the list without task mutation.

### TM-14: Create `TaskList` and empty states

- **Description:** Render task items vertically in supplied newest-first order. Add filter-specific or general understandable empty states for no tasks, no active tasks, and no completed tasks.
- **Priority:** High
- **Dependencies:** TM-11
- **Expected Output:** The list and empty states render correctly for every filter.

### TM-15: Create `TaskItem`

- **Description:** Render the trimmed title, completion status, Complete action for active tasks only, and Delete action for all tasks. Visually distinguish completed tasks using text style and status text. Prevent HTML interpretation of task titles.
- **Priority:** High
- **Dependencies:** TM-09, TM-10, TM-14
- **Expected Output:** Task items expose only status-appropriate actions and completed styling.

### TM-16: Add application Error Boundary

- **Description:** Add an application-level React Error Boundary. Render a concise fallback page or section with a retry/reload affordance. Do not expose task values or validation internals in fallback logs.
- **Priority:** Medium
- **Dependencies:** TM-07
- **Expected Output:** Unexpected render failures display a graceful fallback rather than a broken React surface.

### TM-17: Implement responsive global styles

- **Description:** Establish global styles and replace scaffold styles. Use below 640px for mobile, 640px through 1024px for tablet, and above 1024px for desktop. Use one-column mobile controls, visible tablet and desktop filters, `box-sizing: border-box`, `min-width: 0`, and `overflow-wrap: anywhere` on titles.
- **Priority:** High
- **Dependencies:** TM-12, TM-13, TM-15
- **Expected Output:** The complete interface fits 320px, 768px, and 1280px viewports without horizontal scrolling.

### TM-18: Add component and interaction tests

- **Description:** Test form submission, input clearing, validation feedback, All Tasks default, filter changes, active-only completion controls, completed styling, confirmed and canceled deletion, filtered deletion, empty states, and no reopen action.
- **Priority:** High
- **Dependencies:** TM-12, TM-13, TM-14, TM-15
- **Expected Output:** Component tests cover the primary acceptance workflow and destructive/cancellation behavior.

### TM-19: Add end-to-end acceptance test or manual script

- **Description:** Create an automated browser test if Playwright or an equivalent runner can be added; otherwise document a repeatable manual acceptance script. Cover the full add-complete-filter-delete workflow, invalid and duplicate inputs, refresh reset, filter order, and 320px/768px/1280px layouts.
- **Priority:** Medium
- **Dependencies:** TM-17, TM-18
- **Expected Output:** An executable or repeatable script proves the acceptance summary and refresh behavior.

### TM-20: Run lint and production build

- **Description:** Run ESLint and `npm run build`. Fix implementation defects and React hook or JSX diagnostics. Remove no unrelated warning or source-change scope from the task.
- **Priority:** High
- **Dependencies:** TM-16, TM-17, TM-18
- **Expected Output:** Clean lint output and a successful Vite production bundle.

### TM-21: Perform requirement traceability review

- **Description:** Map every FR-1 through FR-6 and NFR-1 through NFR-3 requirement to implementation evidence and test evidence. Record known out-of-scope exclusions and sign off only where the acceptance summary is demonstrated.
- **Priority:** High
- **Dependencies:** TM-19, TM-20
- **Expected Output:** A completed requirement-to-test matrix or review checklist attached to the implementation work.

## 3. Blocked Tasks

No implementation task is currently blocked by an external dependency. The only unresolved design details are implementation decisions already assigned to TM-01 and TM-02.

Potential future blockers:

- Browser-level test automation is blocked only if no Playwright or compatible browser runner is desired or installable; TM-19 may use the documented manual script in that case.
- Deployment-level CSP configuration is blocked until a hosting target is chosen; this is outside the initial release.
- Persistence and backend work remain intentionally blocked by out-of-scope requirements.

## 4. Recommended Implementation Sequence

1. Execute TM-01 and TM-02 to close architecture ambiguities.
2. Implement TM-03 and TM-04 as pure domain helpers.
3. Configure testing under TM-05, then prove helpers under TM-06.
4. Implement TM-07 through TM-11 for state and mutation behavior.
5. Build TM-12 through TM-15 as the user-facing component slice.
6. Add TM-16 and TM-17 for error fallback and responsive behavior.
7. Add TM-18 and TM-19 for automated and manual acceptance coverage.
8. Complete TM-20 and TM-21 for release verification.

Parallel options:

- TM-12, TM-13, and TM-16 may begin after their direct state dependencies are stable.
- TM-17 may proceed after component structure is known, but final overflow verification should wait until TaskItem is implemented.
- TM-18 can be written alongside components once test dependencies exist.

## 5. Testing Activities

### Domain tests

- Required title, whitespace-only title, and trimmed title behavior.
- Exactly 100 characters accepted and 101 characters rejected.
- Mixed-case and trimmed duplicate rejection across active and completed tasks.
- Unique ID generation and stable React keys.

### Component tests

- All Tasks is selected at startup.
- All, Active, and Completed filters show the correct rows.
- Active tasks show Complete and Delete; completed tasks show Delete only.
- Completion moves the task to Completed Tasks and cannot reopen it.
- Confirmed deletion removes the matching task in all applicable views.
- Canceled deletion leaves every task and field unchanged.
- Empty states explain no matches for each filter.
- Validation feedback appears and clears correctly.
- Enter-key submission and successful input clearing work.

### Responsive tests

- Verify 320px, 768px, and 1280px widths.
- Verify long unbroken titles wrap without expanding the page.
- Verify mobile uses one vertical column and tablet/desktop layouts remain usable.
- Assert no horizontal document or component overflow.

### Build and stability tests

- Run `npm run lint`.
- Run `npm run test:run`.
- Run `npm run build`.
- Inspect the production preview for runtime rendering and interaction errors.
- Verify refresh clears task state and All Tasks becomes selected.

## 6. Definition of Done

- Every task under implementation is mapped to at least one FR or NFR and has passing verification.
- A user can add trimmed, valid, unique tasks and see each new task at the top.
- Empty, whitespace-only, overlength, and duplicate titles show clear feedback and create no task.
- Tasks show title and completion status; active tasks can be completed once and cannot reopen.
- A delete requires confirmation; confirm removes the task and cancel leaves it unchanged.
- All Tasks, Active Tasks, and Completed Tasks filter correctly without changing task data or newest-first order.
- Task state exists only in React memory and is cleared on refresh.
- Desktop, tablet, and mobile layouts remain readable and contain no horizontal scrolling.
- Unexpected validation and rendering cases do not destabilize task state or expose task content in logs.
- Relevant utility and component tests pass, lint passes, and a production build succeeds.
- The final implementation matches `requirements.md`, `architecture.md`, and accepted items in `design-review.md`.
