---
description: Full pre-ship sequence: typecheck, test, lint, build
allowed-tools: Bash(npm *) Bash(git status)
---

Run the full pre-ship sequence:

1. Show current git status (should be clean or only expected changes)
2. Run type check: `npm run type-check` (or `tsc --noEmit`)
3. Run linter: `npm run lint`
4. Run all tests: `npm test`
5. Run build: `npm run build`
6. If all pass: print a clear PASS message
7. If any fail: print which step failed and the error output, then STOP

Do NOT attempt to fix issues automatically. This command is a gate, not a repair tool.
