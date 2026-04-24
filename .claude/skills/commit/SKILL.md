---
name: commit
description: Stage changes and commit with a conventional commit message. Safe to run as-is.
disable-model-invocation: true
allowed-tools: Bash(git status) Bash(git diff *) Bash(git add *) Bash(git commit *) Bash(git log *)
---

# Commit Skill

Stage and commit the current changes with a conventional commit message.

## Usage

```
/commit
```

## Steps

1. Run `git status` to see the current state
2. Run `git diff` for unstaged and `git diff --staged` for staged
3. Decide what to stage:
   - If staged changes exist, use those
   - If not, ask user which files to stage
4. Stage with `git add`
5. Analyze the staged changes to determine:
   - Commit type: feat / fix / docs / style / refactor / perf / test / chore / build / ci
   - Scope: the affected area (component, module, package)
   - Summary: imperative mood, under 70 characters, no trailing period
6. Compose the commit message:
   ```
   type(scope): brief imperative summary

   Optional body explaining WHY the change was made, not WHAT.
   Wrap at 72 characters.
   ```
7. Commit with `git commit -m "..."` using a heredoc for multi-line messages
8. Show `git log -1 --stat` to confirm

## Style rules

- No em-dashes in the message
- No trailing period on the summary line
- No AI-flavored words (leverage, enhance, streamline, seamless, optimize generically)
- No "Co-authored-by: Claude" attribution
- Imperative mood ("Add X" not "Added X" or "Adds X")

## When NOT to commit

- Files with real credentials or `.env` contents
- Files that include unreviewed auto-generated code
- Changes that cause tests to fail (run `/ship` first)
