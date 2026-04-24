---
name: deploy
description: Deploy the application. Runs pre-flight checks and the deployment command.
disable-model-invocation: true
allowed-tools: Bash(npm *) Bash(git status) Bash(git log *)
---

# Deploy Skill

Deploy the application to production.

## Usage

```
/deploy
```

## Steps

1. **Pre-flight checks**:
   - `git status` must be clean (no uncommitted changes)
   - On the main branch (or configured production branch)
   - Up to date with origin
2. **Full test suite**: `npm test`. Fail if any test fails.
3. **Type check**: `npm run type-check` or equivalent. Fail if errors.
4. **Lint**: `npm run lint`. Fail if errors.
5. **Build**: `npm run build`. Fail if build fails.
6. **Show changes**: `git log --oneline -10` to show what is about to deploy
7. **Ask for final confirmation from user**: "Deploy [N] commits to production?"
8. **Deploy**: run the deploy command (`npm run deploy:prod` or equivalent for this project)
9. **Verify**: ping the production health check URL; show the response
10. **Announce**: post to whatever channel is configured (Slack, Linear, etc.) if an MCP server is connected

## Rollback

If deployment fails or health check fails after deploy:

1. Run the rollback command (`npm run rollback` or equivalent)
2. Verify health check
3. Notify the team
4. DO NOT retry deploy until the issue is understood

## Customization

This skill assumes npm scripts. For other stacks, edit the commands:
- Python: `pytest`, `pyright`, `ruff`, custom deploy script
- Rust: `cargo test`, `cargo clippy`, `cargo build --release`, custom deploy
- Go: `go test`, `go vet`, `go build`, custom deploy
