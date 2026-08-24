# AGENTS.md

## Project Overview
Flashcard app with spaced repetition logic. Portfolio project built to demonstrate a React (non-Next.js) + Express stack.

Repo structure:
```
/
├── frontend/   # Vite + React app (this file's current scope)
└── backend/    # Express API (not scaffolded yet — stack TBD)
```

Each folder is an independent package with its own `package.json` and `node_modules`. This is not (yet) a workspace/monorepo setup.

## Current Scope — READ FIRST
This project is in an early, **UI-only** stage. Right now, only work on frontend UI: components, layout, styling, visual states (loading/empty/error skeletons, etc.).

Explicitly out of scope for now — **do not touch, scaffold, or suggest code for these**, even if it seems helpful:
- **Routing:** the project will use React Router, but it is set up and managed manually by the developer only. Do not create routes, loaders, actions, or any router configuration. Do not reference or assume a specific React Router mode (data/framework/declarative) — that decision and its implementation is entirely out of the AI's hands.
- **Authentication:** do not implement, scaffold, or reason about auth/JWT/login flows.
- **Database / backend connections:** do not write API calls, fetch logic tied to real endpoints, or backend/ORM code.

All data shown in components right now should be **mock/example data** (hardcoded arrays, local constants, etc.) — not real fetched data.

## Setup Commands
Run from inside `frontend/`:
- Install deps: `pnpm install`
- Add a dependency: `pnpm add <package>`
- Start dev server: `pnpm dev`
- Build: `pnpm build`
- Preview production build: `pnpm preview`
- Lint: `pnpm lint`

> Backend commands will be added here once the backend stack is decided.

## Tech Stack (frontend)
- **Build tool:** Vite
- **Framework:** React
- **Routing:** React Router (version/mode not yet relevant here — see "Current Scope" above; handled manually by the developer).
- **Data fetching:** N/A for now — all data is mock/example data. Real data fetching is out of scope until routing/backend are wired up.
- **Auth:** out of scope for now — see "Current Scope" above.
- **Package manager:** pnpm — always use `pnpm`, never `npm`/`yarn` commands or lockfiles.

## Code Style & Conventions
- TypeScript preferred over plain JS.
- Components: PascalCase filenames, one component per file.
- Naming: avoid abbreviations in component names related to domain concepts (e.g. prefer full, descriptive names over shortened ones).
- Mock data: keep example/mock data clearly separated (e.g. a `mocks/` or `data/` folder, or a clearly named constant) so it's easy to find and swap out later once real data wiring begins.

## Testing
No test setup yet. When added, document the test command here (e.g. `pnpm test`) and the framework chosen (Vitest recommended given Vite).

## PR / Commit Guidelines
- Keep commits scoped to one logical change (one bugfix, one feature).
- Since this is a solo portfolio project, prioritize clear commit messages over strict conventional-commit formatting — but conventional commits (`feat:`, `fix:`, `chore:`) are welcome if you want the practice.

## Notes for AI Agents
- Do not assume Next.js conventions (no `'use client'`, no App Router, no Server Components, no `next/link`/`next/navigation`) — this is a plain Vite SPA.
- Do not create, edit, or suggest routing code (React Router config, routes, loaders, actions) under any circumstances — routing is fully owned by the developer manually. See "Current Scope" above.
- Do not implement or reason about authentication/JWT — out of scope for now.
- Do not write real API/fetch calls or backend/ORM code — use mock/example data only until told otherwise.
- Do not scaffold or assume backend ORM/framework choices — the backend stack is undecided; ask before generating backend code.