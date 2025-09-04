# Vitaran — React + TypeScript + Vite frontend

A modern single-page marketing/dashboard frontend built with React, TypeScript, Vite and Tailwind CSS. This repository contains the UI for a logistics/transportation platform (components for Hero, Services, Partners, About, Contact, Profile, Auth, and Support).

## Quick overview

- Framework: React 18
- Language: TypeScript
- Bundler / dev server: Vite
- Styling: Tailwind CSS
- Forms/validation: react-hook-form + zod
- Icons: lucide-react
- Routing: react-router-dom
- Linting: ESLint

## Project structure (important files)

- `src/` — application source
  - `App.tsx` — routes and app shell
  - `main.tsx` — React entry
  - `context/AuthContext.tsx` — in-memory auth provider
  - `components/` — UI components (Navbar, Footer, Hero, Services, About, Contact, auth forms, profile pages, support)
- `index.html` — Vite HTML entry
- `dist/` — build output (generated)
- `vite.config.ts`, `tsconfig.*.json`, `tailwind.config.js`, `postcss.config.js` — tooling config
- `package.json` — scripts and dependencies

## Run locally

Make sure Node.js and npm are installed.

```powershell
npm install
npm run dev
```

Build for production:

```powershell
npm run build
npm run preview
```

## Git / GitHub

I initialized a local git repository and created an initial commit for you. To publish to GitHub, either create a repository on GitHub and push, or use the GitHub CLI (`gh`). Example commands are below.

## How to push to GitHub (two options)

Option A — using GitHub CLI (`gh`):

```powershell
Set-Location -LiteralPath "d:\\MyProjects\\website Frontend"
# create a new public repo and push current branch
gh repo create <repo-name> --public --source=. --remote=origin --push
```

Option B — manual (create repo on github.com and then):

```powershell
Set-Location -LiteralPath "d:\\MyProjects\\website Frontend"
# replace <git-remote-url> with the HTTPS or SSH URL of the repo you created
git remote add origin <git-remote-url>
git push -u origin main
```

## Notes & next steps

- Auth is currently in-memory. For production, wire up a backend and persist tokens (localStorage/cookies) and add proper route guards.
- Small JSX fixes may be needed (e.g., `class` -> `className` in a few components) before building.

If you want, I can: add a `.gitignore` if missing, push to a new GitHub repo using the `gh` CLI (if you authorize), or open a PR-ready commit that switches auth to localStorage. Tell me which next step you want.
