# Task Manager Capstone Pull Request

## Summary

Completes the initial React and Vite Task Manager application based on `requirements.md`. The implementation supports validated task creation, newest-first display, one-way completion, confirmed deletion, status filtering, filter-specific empty states, and responsive desktop, tablet, and mobile layouts.

## Changes Made

- Added task data with `id`, trimmed `title`, `completed`, and `createdAt` fields.
- Added input validation for empty, whitespace-only, overlength, and duplicate titles.
- Added case-insensitive duplicate comparison after trimming leading and trailing whitespace.
- Added trimmed titles, active status, and newest-first insertion.
- Added one-way task completion and completed-task styling.
- Added browser confirmation before deletion; cancellation leaves tasks unchanged.
- Added All Tasks, Active Tasks, and Completed Tasks filters, with All Tasks selected by default.
- Added understandable empty-state messages for each filter.
- Replaced scaffold styles with responsive Task Manager styles using desktop, tablet, and mobile breakpoints.
- Added wrapping for long task titles and controls that prevent horizontal scrolling.
- Configured Vitest, jsdom, React Testing Library, and user-event testing.
- Added 15 integration tests covering functional workflows and validation boundaries.
- Added the architecture, design review, implementation plan, peer review, verification report, and PR documentation artifacts.

## Test Evidence

- `npm run test:run`
  - 1 test file passed
  - 15 tests passed
  - 0 tests failed
- `npm run lint`
  - Passed with no ESLint findings
- `npm run build`
  - Passed successfully
  - Vite transformed 17 modules and produced the production bundle
- Browser verification
  - Initial view renders with All Tasks selected
  - Verified at 320px width: document and body width matched the 320px viewport
  - No horizontal overflow was detected

### Test coverage

- Add and trim task titles
- Newest-first ordering
- Empty and whitespace-only titles
- Duplicate titles with mixed case and whitespace
- Exactly 100-character titles
- 101-character titles
- Validation-message clearing
- Complete task
- Confirmed deletion
- Canceled deletion
- All Tasks filter
- Active Tasks filter
- Completed Tasks filter
- All Tasks empty state
- Active Tasks empty state
- Completed Tasks empty state

### Evidence files

- [requirements.md](requirements.md)
- [architecture.md](architecture.md)
- [design-review.md](design-review.md)
- [impl-plan.md](impl-plan.md)
- [review-report.md](review-report.md)
- [verification-report.md](verification-report.md)
- [src/App.test.jsx](src/App.test.jsx)
- [vite.config.js](vite.config.js)
- [src/test/setup.js](src/test/setup.js)

## Known Limitations

- Task state is intentionally available only for the current page session and is cleared on refresh.
- Persistence, authentication, task editing, reopening completed tasks, descriptions, priorities, due dates, reminders, notifications, advanced sorting, and backend storage are out of scope.
- The application does not include an application-level React Error Boundary.
- The browser confirmation API is not wrapped for environments where `window.confirm` may throw.
- Tablet and desktop visual verification was not captured with screenshots; responsive CSS and 320px browser verification are included.
- Deployment CSP configuration is deferred until a hosting target is selected.

## Reviewer Checklist

- [ ] Requirements in `FR-1` through `FR-6` are implemented
- [ ] Empty, whitespace-only, overlength, and duplicate titles are rejected with clear feedback
- [ ] Valid titles are trimmed and appear newest first
- [ ] Active tasks can be completed once
- [ ] Completed tasks cannot reopen
- [ ] Deletion requires confirmation
- [ ] Canceling deletion leaves the task unchanged
- [ ] All Tasks is selected on initial load
- [ ] All, Active, and Completed filters show the correct tasks
- [ ] Filter-specific empty states are understandable
- [ ] Desktop, tablet, and mobile layouts remain usable
- [ ] No horizontal scrolling is present on mobile
- [ ] Automated tests pass
- [ ] ESLint passes
- [ ] Production build passes

## Changelog Entry

```markdown
## Added

- Initial React Task Manager implementation.
- Trimmed task titles with empty, whitespace, length, and duplicate validation.
- Active/completed task status and newest-first task ordering.
- One-way task completion.
- Confirmation-required task deletion.
- All, Active, and Completed task filters.
- Filter-specific empty states.
- Responsive desktop, tablet, and mobile styling.
- Vitest, jsdom, and React Testing Library test coverage.
- Architecture and verification documentation for the capstone project.

## Changed

- Replaced the scaffold UI with the Task Manager interface.
- Added semantic form labels and validation feedback.
- Added accessible selected states for filter controls.

## Out of Scope

- Local Storage or backend persistence.
- Authentication and user accounts.
- Task editing or reopening completed tasks.
- Due dates, descriptions, priorities, reminders, and notifications.
- Advanced sorting and search.
```

## Final Approval Recommendation

**Approve for merge.**

The application satisfies FR-1 through FR-6, passes all 15 automated integration tests, passes ESLint, and produces a successful production build. The responsive layout has also been checked at 320px with no horizontal overflow.

The remaining Error Boundary and confirmation API exception-hardening items are non-blocking follow-up improvements for this capstone scope. Persistence and broader feature work remain intentionally excluded from this release.
