#!/bin/bash
# PreToolUse hook: blocks rm -rf commands.
# Fires only when the matcher `Bash(rm -rf *)` matches in settings.json.

set -euo pipefail

INPUT=$(cat)
COMMAND=$(echo "$INPUT" | jq -r '.tool_input.command // ""')

if echo "$COMMAND" | grep -qE '(^|[[:space:]])rm[[:space:]]+(-[a-zA-Z]*r[a-zA-Z]*f|-[a-zA-Z]*f[a-zA-Z]*r)'; then
  jq -n --arg cmd "$COMMAND" '{
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: ("Destructive rm -rf blocked by starter-pack hook. Command: " + $cmd)
    }
  }'
  exit 0
fi

exit 0
