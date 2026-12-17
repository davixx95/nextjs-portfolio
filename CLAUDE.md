# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Davide Fedele's single-page personal portfolio: a statically exported Next.js site deployed to Cloudflare Pages.

## Critical: command execution environment

Node.js/npm are **not** on the global `PATH` — the toolchain comes from the Nix flake (`flake.nix`) via `direnv`. Every node/npm/npx command must be prefixed:

```bash
direnv exec . <command>
```

Fallback if `direnv` isn't set up: `nix develop --impure -c <command>`

If you see `command not found: node`/`npm`, you forgot this prefix.

Run `npm run dev` in the background; don't block on it. Check changes with `npm run lint`, `npm run typecheck`, `npm test` (Vitest) and `npm run build`; GitHub Actions runs the same four on every push and PR.

**Deploys are automatic, and they don't wait for CI.** Cloudflare Pages is connected to the GitHub repo: every push to `main` deploys production (davide.fedele.dev), and every other branch gets a preview at `<branch>.nextjs-portfolio-7ch.pages.dev`. Never push straight to `main`: work on a branch, open a PR, and merge only once CI is green. `npm run deploy` is just a manual fallback.

For UI changes, don't rely on a successful build alone — run the dev server and verify visually in a browser.

## Architecture

**Static export, no backend.** `output: "export"` means there are no Next.js API routes / route handlers; the site is pure static files.

**Contact form posts to a separate Worker, protected by Turnstile.** `ContactModal.tsx` renders a Cloudflare Turnstile widget (action `contact`) and posts the form plus `cf-turnstile-response` to the `contact-form-handler` Worker (`https://contact-form-handler.fedele-davide.workers.dev/`). The Worker's source lives in `workers/contact-form-handler/` with its own `wrangler.jsonc`; it is deployed independently of the Pages site, and is not built by `npm run build`. It validates fields, runs Turnstile siteverify (checks success, action, and hostname), then sends via Resend. Secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET`, `MAIL_TO`) are Worker secrets, never committed. The Worker calls Resend's HTTP API directly; there is no Resend SDK dependency.

**Local contact-form dev.** `.env.development` points `next dev` at Cloudflare's Turnstile test sitekey and `http://localhost:8787/`. Run the Worker locally with `wrangler dev --config workers/contact-form-handler/wrangler.jsonc` (or the `worker` entry in `.claude/launch.json`) after copying `workers/contact-form-handler/.dev.vars.example` to `.dev.vars` next to it; it uses the test secret and `EMAIL_DRY_RUN=true`. On NixOS, workerd needs `NODE_EXTRA_CA_CERTS` (set in `flake.nix`) for outbound TLS.

**Content is data-driven via JSON.** To change site content (profile copy, experience, skills, projects, metrics, how-i-work), edit the JSON in `src/data/`, not the components. The shapes are the interfaces in `src/types/index.ts`, and `src/data/content.test.ts` checks them. `profile.json` is the single source for name, title, bio, links and career start; the hero, metadata, JSON-LD, social card and terminal all read it through `src/lib/profile.ts`. Never hard-code years of experience: use `{years}` in copy or `yearsLabel()`.

**Anchor navigation uses `history.pushState`, not `router.push`.** `Header.tsx`'s `handleNavClick` intercepts anchor clicks to section IDs, pushes state manually (this is a static scroll site, not routed pages) and smooth-scrolls, offsetting by the sticky header's height.

**Theming: use semantic token classes.** Colors are CSS variables in `src/app/globals.css` (`:root` light, `.dark` dark) mapped into Tailwind's `@theme`; components use classes like `bg-background`, `text-text-main`, `border-border`, never raw color values.
