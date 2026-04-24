#!/usr/bin/env python3
"""
Minimal Claude Managed Agent example.

Creates an agent, an environment, starts a session, streams events.

Setup:
    pip install anthropic
    export ANTHROPIC_API_KEY=sk-ant-...

Run:
    python minimal_agent.py
"""

import os
import sys

try:
    import anthropic
except ImportError:
    print("Missing dep. Install: pip install anthropic")
    sys.exit(1)


def main():
    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key:
        print("ANTHROPIC_API_KEY not set. export ANTHROPIC_API_KEY=sk-ant-...")
        sys.exit(1)

    client = anthropic.Anthropic(api_key=api_key)

    print("Creating agent...")
    agent = client.beta.agents.create(
        model="claude-opus-4-7",
        name="file-analyzer",
        instructions=(
            "You are a code analyzer. When the user asks you to analyze a file, "
            "read it and provide a clear summary of its purpose, dependencies, "
            "and any obvious issues."
        )
    )
    print(f"  Agent ID: {agent.id}")

    print("Creating environment...")
    environment = client.beta.environments.create(name="python-env")
    print(f"  Environment ID: {environment.id}")

    print("Starting session...")
    session = client.beta.sessions.create(
        agent_id=agent.id,
        environment_id=environment.id
    )
    print(f"  Session ID: {session.id}")

    print("\n--- Streaming response ---\n")

    events = client.beta.sessions.stream_session_event(
        session_id=session.id,
        event={
            "type": "user_message",
            "content": "Analyze the current directory. What files are there and what do they do?"
        }
    )

    for event in events:
        if event.type == "message":
            print(f"Claude: {event.content}")
        elif event.type == "tool_result":
            print(f"Tool result: {str(event.output)[:200]}")
        elif event.type == "tool_use":
            print(f"Tool call: {event.name}")

    print("\n--- Done ---")


if __name__ == "__main__":
    main()
