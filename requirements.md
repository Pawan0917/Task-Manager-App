# Task Manager - Requirements

## 1. Purpose

The Task Manager helps an individual manage and track daily tasks. This document defines the requirements for the initial release of the React and Vite application.

## 2. Scope

The release is a single-user task manager. Users can add tasks, view them in a list, mark them complete, delete them with confirmation, and filter the list by completion status.

### In scope

- Add a task with a validated title.
- Display tasks in a vertical list, newest first.
- Mark an active task as complete.
- Delete a task after confirmation.
- Filter the list by all, active, or completed tasks.
- Provide responsive layouts for desktop, tablet, and mobile.
- Keep task data in React local state for the lifetime of the page session.

### Out of scope

- User accounts, login, and authentication.
- Persistence across page refreshes or browser sessions.
- Editing tasks after creation.
- Reopening or marking a completed task active.
- Task descriptions, priorities, due dates, or other task metadata.
- Notifications and reminders.
- Advanced sorting.
- Browser Local Storage or backend storage in this release.

## 3. Users and user story

**User:** An individual managing their personal daily tasks.

**User story:** As an individual, I want to add, view, complete, and delete my daily tasks and filter them by status, so that I can keep track of what I need to do and what I have completed.

## 4. Functional requirements

### FR-1: Add a task

- The application shall provide a text input for a task title and an action to add the task.
- A task title is required, must contain at least one non-whitespace character, and must be no more than 100 characters.
- Leading and trailing whitespace shall be ignored when validating and comparing titles. The title shown in the list shall be trimmed.
- If the title is empty or whitespace-only, the application shall not create a task and shall show a message asking the user to enter a valid task title.
- If the title exceeds 100 characters, the application shall prevent task creation and provide clear feedback.
- When a title duplicates an existing task title, the application shall not create the task and shall inform the user that the task already exists.
- Duplicate comparison shall be case-insensitive and performed after trimming leading and trailing whitespace. For example, `Buy Groceries`, `buy groceries`, and `  Buy Groceries  ` are duplicates.
- A newly created task shall be active and appear at the top of the list.
- After successful creation, the input shall be cleared.

### FR-2: View tasks

- The application shall display tasks in a vertical list.
- Tasks shall be ordered newest first by creation time by default.
- Each task shall display its title and completion status, with available actions appropriate to that status.
- The list shall support an understandable empty state when no tasks match the selected filter.

### FR-3: Complete a task

- The user shall be able to mark an active task as complete.
- A completed task shall be visibly distinguishable from an active task and appear under the Completed Tasks filter.
- Completion is one-way in this release: users cannot mark completed tasks active again.

### FR-4: Delete a task

- The user shall be able to request deletion of a task.
- Before deletion, the application shall ask the user to confirm the action.
- If the user confirms, the task shall be removed from the current task list and all applicable filtered views.
- If the user cancels, the task shall remain unchanged.

### FR-5: Filter tasks

- The application shall provide these filters:
  - **All Tasks:** show active and completed tasks.
  - **Active Tasks:** show only active tasks.
  - **Completed Tasks:** show only completed tasks.
- **All Tasks** shall be selected by default when the application opens.
- Changing the filter shall update the visible list without changing task data or its newest-first ordering.

### FR-6: Task data lifetime

- Task data shall be stored in React local state.
- Tasks shall remain available while the current page application is running.
- Tasks are not required to persist after a page refresh or browser session ends.

## 5. Non-functional requirements

### NFR-1: Responsive design

- The application shall support desktop, tablet, and mobile screen sizes.
- On desktop, the task list shall use the available width and filters shall be visible.
- On tablet, the layout shall adjust to medium screen sizes while keeping all features usable.
- On mobile, the input, filters, and task list shall be arranged in a single vertical column.
- The interface shall remain readable and functional across common screen sizes without horizontal scrolling.

### NFR-2: Stability and error handling

- Invalid user input shall not crash or destabilize the application.
- Unexpected errors shall be handled gracefully without crashing the application.
- Validation feedback shall be clear enough for the user to understand how to correct the input.

### NFR-3: Accessibility requirements

- No additional accessibility requirements were defined for this release.

## 6. Assumptions and decisions

- The application has one personal task list and does not identify or authenticate users.
- A title must be unique across all existing tasks, including completed tasks.
- The displayed task title is trimmed of leading and trailing whitespace; duplicate checking trims and compares case-insensitively.
- Creation time is recorded when a task is added and is used to order tasks newest first.
- Task state is cleared on refresh because persistence is out of scope.
- Empty states and overlength-title feedback are included as usability details; exact copy and visual styling remain implementation decisions.

## 7. Acceptance summary

The initial release is acceptable when a user can add a valid unique task, see it at the top of the list, complete it, find it using the Completed Tasks filter, and delete it only after confirming. Invalid or duplicate titles must not create tasks and must produce clear feedback. The All Tasks filter must be the initial selection, and all required functionality must remain usable on desktop, tablet, and mobile without horizontal scrolling.
