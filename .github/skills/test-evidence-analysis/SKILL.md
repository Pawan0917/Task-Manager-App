---
name: test-evidence-analysis
description: analyze existing task manager test execution evidence and distinguish passed, failed, unexecuted, and missing tests. use for qa evidence audits, test result reliability reviews, and residual test risk summaries without changing the repository.
---
# Test evidence analysis

Assess the reliability and completeness of existing Task Manager QA evidence. Operate read-only. Do not edit, create, delete, commit, or push repository files. Do not add requirements, tests, dependencies, or implementation changes. Do not execute tests unless the user separately authorizes execution; the default is evidence inspection only.

## Procedure
1. Read `requirements.md`, `verification-report.md`, and `review-report.md` if present. Inspect `package.json` to identify test commands and relevant existing test files such as `src/App.test.jsx`. Note missing sources explicitly.
2. Extract actual test cases and their assertions. Distinguish unit/component tests from browser interaction checks and manual review statements.
3. Locate execution evidence: command, timestamp if available, exit status, passing/failing counts, logs, and referenced environment. A written claim of passing tests without logs is `Reported pass (unconfirmed)`; a test defined in source but not shown executed is `Not evidenced`.
4. Classify each material scenario as `Pass evidenced`, `Fail evidenced`, `Reported pass (unconfirmed)`, `Not evidenced`, or `Not applicable`, with exact file/test references. Never invent test counts, execution results, or line numbers.
5. Focus on existing approved behavior, including NFR-2 error handling, `window.confirm` exception handling, Unicode/duplicate title behavior, filtered-view deletion, refresh/reset behavior, and responsive viewport checks only where applicable to the approved baseline. Distinguish confirmed defects from coverage gaps.
6. Highlight contradictions between code review and verification conclusions, and list the additional evidence needed to resolve them. Do not approve release or scope changes.
7. Respond in chat only. Ask for human judgment where a residual risk requires acceptance; never imply that a reported pass or risk acceptance is merge approval.

## Output
- **Evidence inventory:** source file, test file, reports, and execution logs inspected; missing evidence.
- **Test evidence matrix:** Scenario | Existing test / assertion | Execution evidence | Classification | Residual risk.
- **Contradictions:** conflicting statements with file references.
- **Next verification evidence needed:** prioritized, read-only recommendations, no automatic changes.
- **Conclusion:** counts per classification and an explicit statement that release approval remains with a human.

## Example
If `src/App.test.jsx` contains a filtered-delete assertion but no matching run log is available, report: `Filtered-view deletion | src/App.test.jsx: [exact test name] | No matching execution log | Not evidenced | Test exists, outcome unverified`. Do not call this a pass.
