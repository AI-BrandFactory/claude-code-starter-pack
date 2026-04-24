# Setup Guide

## 1. Install Claude Code

```bash
# macOS / Linux
curl -fsSL https://claude.ai/install.sh | bash

# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

Verify:
```bash
claude --version
```

## 2. Clone the starter pack

```bash
git clone https://github.com/AI-BrandFactory/claude-code-starter-pack.git
cd claude-code-starter-pack
```

## 3. Copy into your project

```bash
cp -r .claude /path/to/your/project/
cd /path/to/your/project
```

Make hook scripts executable:
```bash
chmod +x .claude/hooks/*.sh
```

## 4. Customize

### CLAUDE.md
Edit `.claude/CLAUDE.md` with your project's architecture, conventions, and commands.

### Permissions
Edit `.claude/settings.json`:
- Add your project's common commands to the `allow` list
- Keep `deny` as-is (or add more dangerous patterns)
- Adjust `ask` list for operations you want to confirm each time

### Skills
The default skills (review-code, tdd, commit, deploy) work for most Node.js projects. For other stacks:
- Edit `allowed-tools` to match your test/build commands
- Adjust the Steps section for your tools

### Agents
Customize `.claude/agents/*.md` to match your codebase:
- security-reviewer: add project-specific security concerns
- refactor-agent: no changes needed for most projects
- test-writer: adjust test conventions to match your project

## 5. Set up MCP servers (optional but recommended)

### GitHub
```bash
export GITHUB_PAT=ghp_your_token
claude mcp add --transport http github https://api.githubcopilot.com/mcp/ \
  --header "Authorization: Bearer $GITHUB_PAT"
```

### Postgres (read-only recommended)
```bash
export DATABASE_URL=postgres://readonly_user:pass@host/db
claude mcp add --transport stdio postgres \
  --env DATABASE_URL=$DATABASE_URL \
  -- npx -y @modelcontextprotocol/server-postgres
```

### Linear
```bash
claude mcp add --transport http linear https://mcp.linear.app/mcp
# Then /mcp in Claude Code to authorize via OAuth
```

## 6. Verify

```bash
claude
```

Then in the session:
```
/skills
/agents
/hooks
/mcp
/permissions
```

Each should show the starter pack's contents.

## 7. Try a skill

```
/review-code
```

Claude should read your recent git diff and return a structured review.

## Agent SDK starters (optional)

```bash
# Python
cd agent-sdk/python
pip install anthropic
export ANTHROPIC_API_KEY=sk-ant-...
python minimal_agent.py

# TypeScript
cd agent-sdk/typescript
npm install
npx tsx minimal-agent.ts
```
