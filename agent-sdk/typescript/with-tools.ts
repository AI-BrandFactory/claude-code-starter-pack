/**
 * Claude Messages API with custom tool use (TypeScript).
 *
 * Full control over the agentic loop. You handle tool execution in your own code.
 *
 * Setup:
 *   npm install @anthropic-ai/sdk
 *   export ANTHROPIC_API_KEY=sk-ant-...
 *
 * Run:
 *   npx tsx with-tools.ts "your message here"
 */

import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";

const TOOLS: Anthropic.Tool[] = [
  {
    name: "read_file",
    description: "Read a file and return up to 4000 characters of content.",
    input_schema: {
      type: "object",
      properties: {
        path: { type: "string", description: "Path to the file" }
      },
      required: ["path"]
    }
  },
  {
    name: "list_dir",
    description: "List files and directories at the given path.",
    input_schema: {
      type: "object",
      properties: {
        path: { type: "string", description: "Directory path, defaults to current" }
      }
    }
  }
];

function readFileTool(filePath: string): string {
  try {
    return fs.readFileSync(filePath, "utf8").slice(0, 4000);
  } catch (e) {
    return `ERROR: ${(e as Error).message}`;
  }
}

function listDirTool(dirPath: string = "."): string {
  try {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    return entries
      .map((e) => `${e.isDirectory() ? "[dir]" : "[file]"} ${e.name}`)
      .sort()
      .join("\n");
  } catch (e) {
    return `ERROR: ${(e as Error).message}`;
  }
}

function executeTool(name: string, input: Record<string, unknown>): string {
  if (name === "read_file") return readFileTool(input.path as string);
  if (name === "list_dir") return listDirTool((input.path as string) || ".");
  return `ERROR: unknown tool ${name}`;
}

async function run(userMessage: string, maxIterations = 10) {
  const client = new Anthropic();
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: userMessage }];

  for (let i = 0; i < maxIterations; i++) {
    const response = await client.messages.create({
      model: "claude-opus-4-7",
      max_tokens: 2048,
      tools: TOOLS,
      messages
    });

    for (const block of response.content) {
      if (block.type === "text") {
        console.log(`\nClaude: ${block.text}`);
      }
    }

    if (response.stop_reason === "end_turn") return;

    const toolResults: Anthropic.ToolResultBlockParam[] = [];
    for (const block of response.content) {
      if (block.type === "tool_use") {
        console.log(`\n[tool call] ${block.name}(${JSON.stringify(block.input)})`);
        const result = executeTool(block.name, block.input as Record<string, unknown>);
        console.log(`[tool result] ${result.slice(0, 200)}`);
        toolResults.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: result
        });
      }
    }

    messages.push({ role: "assistant", content: response.content });
    messages.push({ role: "user", content: toolResults });
  }

  console.log(`\n[iteration limit reached after ${maxIterations} turns]`);
}

const userMsg =
  process.argv[2] ||
  "List the current directory, then read the most interesting file and summarize it.";

run(userMsg).catch((e) => {
  console.error(e);
  process.exit(1);
});
