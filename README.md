# davide.fedele.dev

[![CI](https://github.com/davixx95/nextjs-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/davixx95/nextjs-portfolio/actions/workflows/ci.yml)

Source of my personal portfolio, live at **[davide.fedele.dev](https://davide.fedele.dev)**.

I'm a Frontend Engineer working mainly with React and Next.js, and I'm growing toward full-stack work. This site is where I try things out: a Three.js computer in the hero with an interactive terminal on its screen, and a contact form that runs through a small Cloudflare Worker.

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript**
- **Tailwind CSS v4** with CSS-variable theme tokens, `next-themes` for light/dark
- **Three.js** via `@react-three/fiber` and `drei` for the hero computer, **Framer Motion** for transitions
- **Cloudflare Pages** for hosting, plus a **Cloudflare Worker** for the contact form
- **Vitest** and **Testing Library** for tests, **GitHub Actions** for CI

## Architecture

```
Browser ──static files──▶ Cloudflare Pages   (next build → ./out)
   │
   └─ contact form + Turnstile token ──▶ contact-form-handler Worker
                                             ├─ validate fields
                                             ├─ Turnstile siteverify (success, action, hostname)
                                             └─ Resend HTTP API ──▶ my inbox
```

- **Static export, no server.** `next.config.ts` sets `output: "export"`. Cloudflare Pages is connected to this repo: every push to `main` runs `npm run build` and deploys `out/` to production, and every other branch gets a preview deployment. `npm run deploy` (`wrangler pages deploy`) can still push a local build by hand.
- **Content is JSON.** Profile copy, experience, skills, projects (with case studies), metrics, "how I work" and the hero stack live in [`src/data/`](src/data). Years of experience are computed from the career start date in `profile.json`, never hard-coded. Their shapes are typed in [`src/types/index.ts`](src/types/index.ts), and the section components only render what's there.
- **Contact form.** [`ContactModal.tsx`](src/components/ui/ContactModal.tsx) renders a Turnstile widget and posts the form to the Worker in [`workers/contact-form-handler/`](workers/contact-form-handler). The Worker:
  - allows CORS only for the origins I list;
  - checks the token with siteverify, including the action and hostname, and rejects the request if siteverify fails or doesn't answer;
  - sends the email through Resend.

  Secrets are stored as Worker secrets and never committed. `EMAIL_DRY_RUN` makes local runs log the email instead of sending it.
- **Hero computer.** [`HeroComputer.tsx`](src/components/three/HeroComputer.tsx) loads an optimized glTF model. The terminal ([`src/components/terminal/`](src/components/terminal)) is regular DOM laid over the screen with a projective `matrix3d`, so it stays selectable and accessible.

## Running it locally

The dev environment is a Nix flake (`devenv` + `direnv`), so Node comes from the flake. Any Node 22 install works too.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # Vitest, once (npm run test:watch to watch)
npm run build      # static export to ./out
```

To try the contact form locally, copy `workers/contact-form-handler/.dev.vars.example` to `.dev.vars` and run the Worker:

```bash
npx wrangler dev --config workers/contact-form-handler/wrangler.jsonc --port 8787
```

`.env.development` already points `next dev` at Turnstile's test sitekey and at `http://localhost:8787/`. It is committed on purpose: both values are public (Cloudflare's documented always-pass test key and a localhost URL), and no secrets live in it. Real secrets are Worker secrets.

## Verification

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs lint, type checking, tests and the build as parallel jobs on every push and pull request, with each action pinned to a commit SHA. CI doesn't deploy, and Pages doesn't wait for it: a push to `main` goes live whether or not CI passes. So changes go through a pull request, and only get merged once CI is green.

The tests cover what would break quietly:

- **Contact Worker** ([`index.test.js`](workers/contact-form-handler/src/index.test.js)): CORS, field validation, Turnstile rejection (failed token, wrong action, wrong hostname, siteverify unreachable, missing secret, all failing closed), Resend payloads with header-injection stripping, dry-run mode, upstream errors.
- **Content** ([`content.test.ts`](src/data/content.test.ts)): the JSON in `src/data/` still matches what the components expect.
- **Terminal**: the in-memory filesystem, path resolution, commands and tab completion.
- **Sections**: each renders its data (case studies, tiered skills, computed metrics).

## Working with Claude Code

I built most of this site with [Claude Code](https://claude.com/claude-code), the same way I work on client projects:

1. I scope the change.
2. The agent drafts the code and the tests together.
3. I review the diff and check the result in the browser.
4. CI runs lint, type checks, tests and the build before anything counts as done.

[`CLAUDE.md`](CLAUDE.md) holds the project context the agent works from. Commits co-authored with Claude carry a `Co-Authored-By` trailer.

## Credits

- "Vintage Terminal" 3D model by NoMoreFeelings ([Sketchfab](https://sketchfab.com/3d-models/vintage-terminal-847c174b86e24d868d25217ca2297886)), licensed CC BY 4.0. It was optimized with [`scripts/optimize-terminal-model.mjs`](scripts/optimize-terminal-model.mjs).
- Brand icon paths from [Simple Icons](https://simpleicons.org) (CC0).
