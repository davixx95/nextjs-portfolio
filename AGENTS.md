# AGENTS.md

**Tech Stack**: Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion, TypeScript 5.7.

## 🚨 CRITICAL RULE: Command Execution

Node.js and npm are NOT in the global `PATH`. This project is accessed via WSL.
**All node/npm/npx commands MUST be prefixed with:**
```bash
wsl direnv exec . <command>
```
*(Fallback: `wsl nix develop --impure -c <command>`)*

## 💡 Agent Guidelines

- **`command not found: node/npm`**: You forgot the `wsl direnv exec .` prefix.
- **Dev Servers**: Run `npm run dev` in background tasks so execution isn't blocked.
- **Visual Verification**: DO NOT rely solely on successful builds. Use browser tools (Chrome DevTools MCP or `/browser`) to verify UI changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
