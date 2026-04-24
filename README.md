# Claude Code 0 to Hero Starter Pack

Companion repository for **The Claude Code 0 to Hero Starter Pack**, current to Claude Opus 4.7, April 2026.

Working templates for every Claude Code primitive: slash commands, skills, hooks, subagents, MCP configurations, Agent SDK starter apps, and workflow recipes. Clone, copy into your `.claude/` folder, customize the names to fit your project, ship.

---

> **Part of the AI BrandFactory open toolkit.**
> Free to use and adapt with attribution.
> More tools, templates, and AI systems at [aibrandfactory.com](https://www.aibrandfactory.com)
>
> Get the full playbook PDF and Notion guide at [files.aibrandfactory.com/playbooks/claude-code-starter-pack](https://files.aibrandfactory.com/playbooks/claude-code-starter-pack).

---

## What This Contains

```
.claude/
├── commands/              # Custom slash commands
│   ├── commit-staged.md   # /commit-staged
│   ├── review-diff.md     # /review-diff
│   └── ship.md            # /ship (build, test, deploy)
├── skills/                # Reusable invokable workflows
│   ├── review-code/
│   ├── tdd/
│   ├── commit/
│   └── deploy/
├── agents/                # Custom subagent definitions
│   ├── security-reviewer.md
│   ├── refactor-agent.md
│   └── test-writer.md
├── hooks/                 # Deterministic event scripts
│   ├── block-rm.sh        # PreToolUse: block rm -rf
│   ├── lint-on-edit.sh    # PostToolUse: lint edited files
│   └── test-on-commit.sh  # PreToolUse: run tests before commit
├── mcp-examples/          # MCP server configurations
│   ├── github.json
│   ├── postgres.json
│   ├── linear.json
│   └── custom-server-template/
├── settings.json          # Example permissions + hooks config
└── CLAUDE.md              # Example project context file

agent-sdk/
├── python/                # Python Agent SDK starter
│   ├── minimal_agent.py
│   └── with_tools.py
└── typescript/            # TypeScript Agent SDK starter
    ├── minimal-agent.ts
    └── with-tools.ts

recipes/                   # Workflow recipes from Part 8
├── 01-code-review.md
├── 02-refactor-at-scale.md
├── 03-tdd-workflow.md
├── 04-debug-with-hooks.md
├── 05-multi-repo.md
├── 06-parallel-worktrees.md
├── 07-log-monitoring.md
├── 08-permission-rules.md
├── 09-claude-md-setup.md
└── 10-pipe-to-claude.md
```

## Who It's For

- Solo developers new to Claude Code who want a productive setup on day 1
- Engineering teams standardizing Claude Code configs across a codebase
- Agencies building Claude-powered tools for clients
- Anyone who wants every Claude Code primitive working in one place

## Setup

### Requirements

- Claude Code installed ([install guide](https://claude.ai/install.sh))
- A Claude subscription (Pro, Max, Team) or Anthropic API credits
- Python 3.11+ for Agent SDK examples (optional)
- Node.js 20+ for TypeScript Agent SDK examples (optional)

### Installation in an existing project

```bash
# From your project root:
curl -L https://github.com/AI-BrandFactory/claude-code-starter-pack/archive/refs/heads/main.zip -o starter.zip
unzip starter.zip 'claude-code-starter-pack-main/.claude/*' -d .
mv claude-code-starter-pack-main/.claude .
rm -rf claude-code-starter-pack-main starter.zip
```

Or just `git clone` this repo and copy the `.claude/` folder into your project.

### First run

```bash
cd your-project
claude
```

In your Claude Code session, try:

```
/skills
/agents
/hooks
/mcp
```

You should see the templates from this starter pack listed.

### Customize

1. Edit `.claude/CLAUDE.md` with your project's architecture, conventions, commands
2. Edit `.claude/settings.json` to match your desired permissions
3. Customize the skills in `.claude/skills/` to match your workflows
4. Configure MCP servers in `.claude/mcp-examples/` and register them via `claude mcp add`

## Agent SDK starter apps

### Python

```bash
cd agent-sdk/python
pip install anthropic
export ANTHROPIC_API_KEY=sk-ant-...
python minimal_agent.py
```

### TypeScript

```bash
cd agent-sdk/typescript
npm install
export ANTHROPIC_API_KEY=sk-ant-...
npx tsx minimal-agent.ts
```

## docs/

- [`docs/SETUP.md`](docs/SETUP.md): detailed setup walkthrough
- [`docs/CUSTOMIZE.md`](docs/CUSTOMIZE.md): how to adapt each primitive
- [`docs/TROUBLESHOOTING.md`](docs/TROUBLESHOOTING.md): common issues

## License

Free to use with attribution. See [LICENSE](LICENSE).

Built by [AI BrandFactory](https://www.aibrandfactory.com). The full playbook at [files.aibrandfactory.com/playbooks/claude-code-starter-pack](https://files.aibrandfactory.com/playbooks/claude-code-starter-pack).
