---
description: Structured code review of uncommitted or staged changes
allowed-tools: Bash(git *) Read Grep Glob
---

Run a structured code review on the current diff:

1. Run `git diff HEAD` to see all uncommitted changes
2. For each changed file, read the file to understand the surrounding context
3. Review each change against this checklist:
   - **Correctness**: does it do what the commit message says?
   - **Code quality**: naming, complexity, duplication, clarity
   - **Tests**: are tests updated? new tests for new functionality?
   - **Security**: input validation, secrets, auth, injection risks
   - **Performance**: obvious inefficiencies, N+1 queries, unbounded loops
   - **Style**: matches project conventions (see CLAUDE.md)
4. Report findings organized by priority:
   - **Critical** (must fix before merging): bugs, security issues, breaking changes
   - **Warning** (should fix): quality issues, missing tests, code smells
   - **Suggestion** (consider): style improvements, refactoring opportunities
5. For each finding, include: `file:line`, one-sentence issue, recommended fix
6. End with a summary: ship / fix first / major rework needed
