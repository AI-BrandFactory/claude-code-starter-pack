/**
 * Minimal Claude Managed Agent example (TypeScript).
 *
 * Creates an agent, an environment, starts a session, streams events.
 *
 * Setup:
 *   npm install @anthropic-ai/sdk
 *   export ANTHROPIC_API_KEY=sk-ant-...
 *
 * Run:
 *   npx tsx minimal-agent.ts
 */

import Anthropic from "@anthropic-ai/sdk";

async function main() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error("ANTHROPIC_API_KEY not set");
    process.exit(1);
  }

  const client = new Anthropic({
    apiKey,
    defaultHeaders: {
      "anthropic-beta": "managed-agents-2026-04-01"
    }
  });

  console.log("Creating agent...");
  const agent = await client.beta.agents.create({
    model: "claude-opus-4-7",
    name: "file-analyzer",
    instructions:
      "You are a code analyzer. When the user asks you to analyze a file, read it and provide a clear summary of its purpose, dependencies, and any obvious issues."
  });
  console.log(`  Agent ID: ${agent.id}`);

  console.log("Creating environment...");
  const environment = await client.beta.environments.create({ name: "node-env" });
  console.log(`  Environment ID: ${environment.id}`);

  console.log("Starting session...");
  const session = await client.beta.sessions.create({
    agentId: agent.id,
    environmentId: environment.id
  });
  console.log(`  Session ID: ${session.id}`);

  console.log("\n--- Streaming response ---\n");

  const stream = await client.beta.sessions.streamSessionEvent({
    sessionId: session.id,
    event: {
      type: "user_message",
      content: "Analyze the current directory. What files are there and what do they do?"
    }
  });

  for await (const event of stream) {
    if (event.type === "message") {
      console.log(`Claude: ${event.content}`);
    } else if (event.type === "tool_result") {
      console.log(`Tool result: ${String(event.output).slice(0, 200)}`);
    } else if (event.type === "tool_use") {
      console.log(`Tool call: ${event.name}`);
    }
  }

  console.log("\n--- Done ---");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
