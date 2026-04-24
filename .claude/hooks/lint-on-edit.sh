#!/bin/bash
# PostToolUse hook: runs lint on the file that was just edited.
# Non-blocking: reports issues but does not prevent the edit.

set -euo pipefail

INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // ""')

if [[ -z "$FILE_PATH" ]]; then
  exit 0
fi

# Only lint code files, not docs, config, etc.
case "$FILE_PATH" in
  *.ts|*.tsx|*.js|*.jsx)
    if command -v npx >/dev/null 2>&1; then
      npx eslint --no-eslintrc --config .eslintrc.json "$FILE_PATH" 2>&1 || true
    fi
    ;;
  *.py)
    if command -v ruff >/dev/null 2>&1; then
      ruff check "$FILE_PATH" 2>&1 || true
    fi
    ;;
  *.go)
    if command -v golangci-lint >/dev/null 2>&1; then
      golangci-lint run "$FILE_PATH" 2>&1 || true
    fi
    ;;
esac

exit 0
