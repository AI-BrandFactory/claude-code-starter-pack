---
description: Stage, review, and commit changes with a conventional commit message
allowed-tools: Bash(git *) Bash(gh *)
---

Stage and commit the current changes:

1. Run `git status` to see the current state
2. Run `git diff --staged` and `git diff` to see all changes
3. Stage any unstaged relevant changes with `git add`
4. Review the staged changes one more time
5. Write a conventional commit message:
   - Types: feat, fix, docs, style, refactor, perf, test, chore, build, ci
   - Format: `type(scope): brief imperative description`
   - Body: why the change was made (not what)
   - No em-dashes, no AI-flavored words, no trailing period
6. Commit with `git commit -m "..."`
7. Show the final git log with `git log -1 --stat`

Do NOT push. User will push explicitly.
