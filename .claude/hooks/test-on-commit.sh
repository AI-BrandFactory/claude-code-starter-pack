#!/bin/bash
# PreToolUse hook: runs tests before git commit.
# Blocks the commit if tests fail.

set -euo pipefail

INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // ""')

# Only fire on git commit
if ! echo "$COMMAND" | grep -qE '^git[[:space:]]+commit'; then
  exit 0
fi

# Run tests
if command -v npm >/dev/null 2>&1 && [[ -f "package.json" ]]; then
  if ! npm test >/tmp/test-output.txt 2>&1; then
    OUTPUT=$(cat /tmp/test-output.txt)
    jq -n --arg output "$OUTPUT" '{
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: ("Tests failed. Commit blocked. Run npm test to see errors:\n\n" + $output)
      }
    }'
    exit 0
  fi
fi

exit 0
