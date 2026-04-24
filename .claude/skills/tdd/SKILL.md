---
name: tdd
description: Test-driven development workflow. Use to implement new functionality with test-first discipline.
disable-model-invocation: true
allowed-tools: Read Glob Grep Edit Bash(npm test *) Bash(npm run *)
context: fork
---

# TDD Skill

Implement new functionality using strict test-driven development.

## Usage

```
/tdd "Users can log in with email and password"
```

## Steps

1. **Understand the requirement**: read the argument, clarify ambiguity with the user if needed
2. **Find the right test file**: search `tests/` for the closest existing test file; if none, create a new one matching the project's test file conventions
3. **Write the failing test**:
   - Describe the expected behavior in plain language first (as a comment)
   - Write the test
   - Run `npm test` and verify the test FAILS (red phase)
4. **Implement the minimum code to pass**:
   - Find the target source file (or create it)
   - Write just enough code to pass the test
   - Run `npm test` and verify the test PASSES (green phase)
5. **Refactor**:
   - Improve the code while keeping the test passing
   - Run `npm test` after each change to confirm no regression
6. **Run the full test suite**:
   - `npm test` with all tests
   - Confirm no regressions in other tests
7. **Summary**:
   - Show the test(s) added
   - Show the source code added/modified
   - Confirm all tests pass

## Rules

- NEVER implement code before writing a failing test
- NEVER commit with failing tests
- NEVER delete or disable existing tests to make new tests pass
- If a refactor breaks tests, the refactor is wrong (not the tests)
