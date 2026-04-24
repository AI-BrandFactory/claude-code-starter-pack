#!/usr/bin/env python3
"""
Claude Messages API with custom tool use.

Full control over the agentic loop. You handle tool execution in your own code.

Setup:
    pip install anthropic
    export ANTHROPIC_API_KEY=sk-ant-...

Run:
    python with_tools.py
"""

import os
import sys
import json
from pathlib import Path

try:
    import anthropic
except ImportError:
    print("Missing dep. Install: pip install anthropic")
    sys.exit(1)


def read_file_tool(path: str) -> str:
    """Actual implementation of the read_file tool."""
    try:
        return Path(path).read_text(encoding="utf-8")[:4000]
    except Exception as e:
        return f"ERROR: {e}"


def list_dir_tool(path: str = ".") -> str:
    """Actual implementation of the list_dir tool."""
    try:
        entries = sorted(Path(path).iterdir())
        return "\n".join(f"{'[dir]' if e.is_dir() else '[file]'} {e.name}" for e in entries)
    except Exception as e:
        return f"ERROR: {e}"


TOOLS = [
    {
        "name": "read_file",
        "description": "Read a file and return up to 4000 characters of content.",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {"type": "string", "description": "Path to the file"}
            },
            "required": ["path"]
        }
    },
    {
        "name": "list_dir",
        "description": "List files and directories at the given path.",
        "input_schema": {
            "type": "object",
            "properties": {
                "path": {"type": "string", "description": "Directory path, defaults to current"}
            },
            "required": []
        }
    }
]


def execute_tool(name: str, input: dict) -> str:
    """Route tool calls to their implementations."""
    if name == "read_file":
        return read_file_tool(input["path"])
    elif name == "list_dir":
        return list_dir_tool(input.get("path", "."))
    return f"ERROR: unknown tool {name}"


def run(user_message: str, max_iterations: int = 10):
    client = anthropic.Anthropic()

    messages = [{"role": "user", "content": user_message}]

    for i in range(max_iterations):
        response = client.messages.create(
            model="claude-opus-4-7",
            max_tokens=2048,
            tools=TOOLS,
            messages=messages
        )

        # Print any text the model returned
        for block in response.content:
            if block.type == "text":
                print(f"\nClaude: {block.text}")

        # If done, exit the loop
        if response.stop_reason == "end_turn":
            return

        # Otherwise handle tool calls
        tool_results = []
        for block in response.content:
            if block.type == "tool_use":
                print(f"\n[tool call] {block.name}({json.dumps(block.input)})")
                result = execute_tool(block.name, block.input)
                print(f"[tool result] {result[:200]}")
                tool_results.append({
                    "type": "tool_result",
                    "tool_use_id": block.id,
                    "content": result
                })

        # Append assistant response and tool results to messages
        messages.append({"role": "assistant", "content": response.content})
        messages.append({"role": "user", "content": tool_results})

    print(f"\n[iteration limit reached after {max_iterations} turns]")


if __name__ == "__main__":
    if not os.environ.get("ANTHROPIC_API_KEY"):
        print("ANTHROPIC_API_KEY not set.")
        sys.exit(1)

    user_msg = sys.argv[1] if len(sys.argv) > 1 else (
        "List the current directory, then read the most interesting file and summarize it."
    )
    run(user_msg)
