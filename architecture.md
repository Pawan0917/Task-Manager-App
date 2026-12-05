# Task Manager Application Architecture

## 1. Architecture Overview

The Task Manager is a single-page, client-side React application built with Vite. It follows a component-based architecture in which `App` owns the in-memory task state and composes focused UI components for task entry, filtering, and task presentation.

The application has four logical concerns:

- **Presentation:** Responsive components render controls and task information.
- **State:** React local state is the single source of truth for tasks and UI selections.
- **Domain validation:** Task titles are trimmed, validated, and checked for duplicates before state changes.
- **Interaction:** Event handlers add, complete, and delete tasks, and `window.confirm` is used for destructive actions.

The architecture is intentionally small. It does not introduce Redux, context, routing, persistence, authentication, or a backend because those dependencies are outside the initial release. React state will be lost on refresh, as required.

## 2. Technology Stack

### Frontend

- **React 19** for declarative components and local state management.
- **JavaScript (ES modules)** for application logic.
- **React DOM** for mounting the application in the browser.

### Build Tool

- **Vite 8** for development, bundling, and production builds.
- **ESLint** for source quality and common React correctness checks.

### Styling

- **CSS** using `src/index.css` for global reset and theme variables and `src/App.css` for application component styles.
- **Responsive CSS** with flexible columns, wrapping controls, and media queries for desktop, tablet, and mobile layouts.
- No external UI or CSS framework is required for this release.

## 3. Component Diagram

```mermaid
flowchart TB
    Browser[Browser DOM]

    subgraph ReactApplication[React Application]
        Main[main.jsx]
        App[App]
        TaskForm[TaskForm]
        TaskFilters[TaskFilters]
        TaskList[TaskList]
        TaskItem[TaskItem]
        Confirmation[Confirmation Dialog]

        Main --> App
        App --> TaskForm
        App --> TaskFilters
        App --> TaskList
        TaskList --> TaskItem
        TaskItem --> Confirmation
    end

    Browser --> Main
    Confirmation --> Browser
```

`Confirmation Dialog` represents the browser-native `window.confirm` interaction invoked by the task deletion handler. It is not a separately persistent application state.

## 4. Data Flow Diagram

```mermaid
flowchart LR
    User[User]

    subgraph UI[React UI]
        Form[TaskForm]
        Filters[TaskFilters]
        List[TaskList]
        Item[TaskItem]
        Feedback[Validation Feedback]
    end

    subgraph State[App Local State]
        Tasks[(tasks)]
        Filter[(activeFilter)]
        FormState[(taskTitle)]
        Error[(validationMessage)]
    end

    User -->|Enter title and add| Form
    Form -->|Trim and validate| State
    State -->|Validation result| Feedback
    Feedback -->|Clear feedback or error| Form

    User -->|Select status filter| Filters
    Filters -->|Set filter| Filter
    Tasks -->|All tasks| State
    Filter -->|Filter tasks| State
    State -->|Newest-first matching tasks| List
    List --> Item

    User -->|Complete task| Item
    User -->|Request delete| Item
    Item -->|Complete or confirm-delete event| State
    State -->|Updated task array| List
```

### State transitions

- **Add:** trim input, validate length and uniqueness, create an active task with a unique ID and creation timestamp, and prepend it to `tasks`.
- **Complete:** find the requested task and set `completed` to `true`; completed tasks cannot return to active.
- **Delete:** when confirmation is accepted, remove the task ID from `tasks`; cancellation performs no state change.
- **Filter:** change only `activeFilter`; derive the visible list without changing task order or task data.

## 5. Component Responsibilities

### `main.jsx`

- Mounts the React application in the DOM.
- Imports the global stylesheet.
- Enables `StrictMode` for development-time lifecycle and side-effect checks.

### `App`

- Owns `tasks`, `activeFilter`, `taskTitle`, and `validationMessage` state.
- Provides immutable state update handlers for add, complete, and delete operations.
- Runs title validation and duplicate checking across all tasks.
- Derives the visible tasks according to the selected filter.
- Keeps newest-first ordering by prepending new tasks and never changing task order during completion or filtering.

### `TaskForm`

- Renders the task title input and Add Task action.
- Reports input and submit events to `App`.
- Displays clear validation feedback below or beside the input.
- Clears the input only after successful task creation.

### `TaskFilters`

- Renders All Tasks, Active Tasks, and Completed Tasks controls.
- Highlights the selected filter for clear status communication.
- Sends the selected filter value to `App`.

### `TaskList`

- Renders the filtered tasks in the order supplied by `App`.
- Renders an understandable empty state when no task matches the current filter.
- Uses a vertical list layout that remains usable at every viewport size.

### `TaskItem`

- Displays the title and active/completed status.
- Applies a visually distinct completed style, such as muted text and strike-through.
- Shows a Complete action only for active tasks.
- Provides a Delete action for every task and delegates confirmation handling to `App`.

## 6. State Management Approach

React `useState` is sufficient for the release and keeps state lifetime aligned with the page session.

The proposed state shape is:

```text
tasks:
  [
    {
      id: string,
      title: string,
      completed: boolean,
      createdAt: number
    }
  ]

activeFilter: "all" | "active" | "completed"
taskTitle: string
validationMessage: string
```

Recommended implementation patterns:

- Store tasks as a new array on every mutation rather than mutating existing objects or array entries.
- Use a monotonic or timestamp-based unique ID strategy, and fall back to collision handling if required.
- Sort only when creating or during a derived view; new tasks should be prepended using creation time as the ordering basis.
- Derive filtered lists in `App` or a small pure helper instead of storing separate copies for each filter.
- Trim task titles before storage and compare `title.trim().toLocaleLowerCase()` against existing titles.
- Return the first applicable validation message: required title, title longer than 100 characters, or duplicate title.
- No state should be written to browser storage or a backend.

A reducer can replace the `useState` for `tasks` if the implementation grows, but it is not required for this one-list application.

## 7. Folder Structure

```text
Task Manager App/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── TaskForm.jsx
│   │   ├── TaskFilters.jsx
│   │   ├── TaskList.jsx
│   │   └── TaskItem.jsx
│   ├── utils/
│   │   └── taskValidation.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── requirements.md
├── architecture.md
└── README.md
```

For a small initial release, components may remain in `src/components`; separate utility modules are used only for domain logic that benefits from focused unit tests, such as title normalization and duplicate checking.

## 8. Design Decisions and Rationale

### One React state owner

`App` owns task data and UI state so every component reads a consistent state snapshot. Prop drilling remains shallow and avoids adding a global store for a small application.

### Derived filtering

Filtering is derived from `tasks` and `activeFilter`. This prevents duplicate task collections from becoming inconsistent and keeps completion/deletion updates effective across all filtered views.

### Trimmed, normalized task titles

Titles are trimmed before validation and storage. Duplicate comparison is case-insensitive and uses trimmed titles, satisfying uniqueness across active and completed tasks.

### Newest-first ordering

A creation timestamp is stored with every task. New tasks are inserted at the start of the array, while completing or deleting tasks does not reorder the remaining array. This makes order deterministic and easy to derive.

### Native confirmation dialog

`window.confirm` provides a confirmation interaction without introducing a modal framework or extra state. A confirmed delete removes the task; cancellation leaves it unchanged.

### Semantic and resilient UI

The form uses an associated label or accessible input name, submit behavior can be triggered with the Enter key, filter controls communicate their selected state, and empty states explain why the list has no items. These patterns keep invalid input from destabilizing the application and preserve usability.

### Responsive CSS

The layout uses a constrained centered content width on desktop, an adjusted two-column or full-width control arrangement on tablet, and a vertical single-column arrangement on mobile. Controls and text use wrapping and `box-sizing` so horizontal scrolling is avoided.

### Requirement traceability

| Requirement | Architectural response |
|---|---|
| FR-1 Add a task | `TaskForm` submits to `App`; title trimming, 100-character validation, and normalized duplicate checks happen before state mutation. Successful adds prepend an active task and clear input. |
| FR-2 View tasks | `TaskList` renders derived tasks vertically with newest-first order and filter-specific empty states. |
| FR-3 Complete a task | `TaskItem` exposes Complete only for active tasks and `App` performs a one-way completed-state update. |
| FR-4 Delete a task | `TaskItem` requests deletion; `App` opens `window.confirm`, removes the task only on confirmation, and ignores cancellation. |
| FR-5 Filter tasks | `TaskFilters` updates `activeFilter`; `App` derives All, Active, or Completed views without modifying `tasks`. |
| FR-6 Session lifetime | React local state retains tasks while mounted and naturally clears on refresh. |
| NFR-1 Responsive design | CSS uses flexible layouts and breakpoints for desktop, tablet, and mobile with no fixed-width content. |
| NFR-2 Stability | Validation is bounded and performed before mutations; unexpected UI errors are kept inside normal React rendering behavior and do not affect stored task format. |
| NFR-3 Accessibility | Although no formal scope was defined, semantic controls, visible state, keyboard-friendly form submission, and clear feedback are included at low cost. |

## 9. Future Enhancements

Future work may introduce these capabilities, but none are part of the initial architecture scope:

- Browser Local Storage or an equivalent persistence API.
- Task editing and reopening completed tasks.
- Due dates, descriptions, priorities, reminders, and notifications.
- Advanced sorting and richer search.
- A service or repository abstraction if backend persistence is introduced.
- User accounts and authentication.
- API communication and server-side task storage.
- A modal component library or application-level notification system.

If persistence or backend integration is added later, task mutation should move behind a service/repository boundary and loading/error state should be added explicitly. Until then, React local state remains the authoritative runtime model.
