---
name: review-code
description: Run a structured code review on recent changes. Use after significant edits or before committing.
disable-model-invocation: false
allowed-tools: Read Grep Glob Bash(git diff *) Bash(git log *) Bash(npm test *)
model: sonnet
effort: high
context: fork
---

# Code Review Skill

Run a structured code review:

## Steps

1. Run `git diff HEAD` to see all uncommitted changes (or `git diff main...HEAD` for branch changes)
2. For each changed file, read the full file to understand context beyond the diff
3. Review against the checklist in `./checklist.md` (if present) plus the standard criteria below
4. Return findings organized by priority

## Standard review criteria

### Correctness
- Does it accomplish the stated goal?
- Edge cases handled (empty inputs, errors, race conditions)?
- Backward compatibility preserved where promised?

### Code quality
- Naming: clear, consistent, searchable
- Complexity: functions small enough to test?
- Duplication: any copy-paste that should be extracted?
- Clarity: would a new team member understand this?

### Tests
- Are tests updated for the changes?
- New tests for new functionality?
- Edge cases covered?
- Fast enough to run in CI?

### Security
- Input validation on all user-facing boundaries
- No secrets, tokens, or credentials in code
- Auth checks on privileged operations
- Injection risks (SQL, XSS, command) defended

### Performance
- Obvious inefficiencies (N+1 queries, unbounded loops, large memory)
- Appropriate indexing / caching
- API response times reasonable

### Style
- Matches project conventions (see CLAUDE.md)
- Formatting consistent (Prettier / equivalent)
- No lint warnings

## Output format

```
## Critical
1. src/auth.ts:42, SQL injection risk in query builder.
   Fix: use parameterized queries.

## Warnings
1. src/utils.ts:18, function exceeds 60 lines and does three things.
   Fix: extract validateInput() and formatOutput() as separate functions.

## Suggestions
1. tests/auth.test.ts, consider adding a test for expired token edge case.

## Verdict
Ship after the Critical item is fixed. Warnings can be addressed in a follow-up PR.
```
