# Project: [YOUR PROJECT NAME]

Replace this file with your own project context. Claude Code reads CLAUDE.md at every session start.

## Architecture

- Describe your stack (TypeScript, Node.js, React, Postgres, etc.)
- Monorepo structure if applicable (packages/, apps/, services/)
- Key directories and what lives where

## Conventions

- Module system (ESM, CommonJS)
- Commit message style (conventional, imperative, etc.)
- Testing expectations (unit / integration / e2e)
- Formatting rules (Prettier, EditorConfig, etc.)
- Naming conventions (camelCase / snake_case / kebab-case)

## Key Commands

- `npm test`: run unit tests
- `npm run build`: build all packages
- `npm run lint`: format and lint
- `npm run dev`: start dev server

Replace with your actual commands.

## Tools and Access

- GitHub CLI (`gh`) authenticated
- Database: connection string in `.env.local`
- External APIs: list the ones Claude can call

## Dangerous Patterns to Avoid

- No hardcoded credentials or API keys
- No `eval()` or dynamic `Function()` calls
- No `rm -rf` without explicit approval
- No unapproved dependency additions

## Style Preferences

- No em-dashes in commit messages
- No AI-flavored words (leverage, enhance, streamline, seamless, optimize generically)
- No trailing periods in commit summaries
