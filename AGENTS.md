# AGENTS.md

Instructions for AI coding tools (Claude Code, Cursor, GitHub Copilot, etc.) working in this repo.

## What this repo is

Andrew Richter's personal portfolio site: `https://www.andrewtrichter.com/`. It's a monorepo with three top-level pieces:

| Folder | What it is | Status |
| --- | --- | --- |
| `svelte-app/` | **The live site.** SvelteKit 2 + Svelte 5 frontend. This is where almost all work happens. | Active |
| `root/` | The previous static HTML/CSS/JS version of the site. | **Legacy — being deleted soon. Do not edit or build on this. Ignore unless explicitly asked.** |

If a task doesn't specify which app, assume `svelte-app/`. Each folder above also has its own README with more detail — check the relevant one before working in it.

## Tech stack

### **svelte-app/**

- SvelteKit 2 + Svelte 5 (runes), TypeScript, Vite 7
- Styling: Tailwind CSS v4 (via `@tailwindcss/vite`), plus `tailwind-merge` / `tailwind-variants` for variant-driven components
- UI primitives: Bits UI for the select interaction, styled locally with Tailwind
- Content: local TypeScript and Svelte files
- Adapter: `@sveltejs/adapter-vercel` for Vercel

**Package manager: Yarn 4 (via Corepack).** Never use npm or Yarn 1. Don't add a `package-lock.json`.

## Common commands

Run these from `svelte-app/`, not the repo root.

### **svelte-app/ commands**

```sh
yarn install       # first-time setup
yarn dev           # dev server
yarn build          # production build
yarn preview        # preview the build
yarn check           # svelte-kit sync + svelte-check (type checking)
yarn fmt             # prettier --write
yarn fmt:check       # prettier --check
```

## Content

Keep page content in Svelte or TypeScript files under `svelte-app/src/`. Use reusable components for shared patterns and local assets for images.

## Design tokens

Brand fonts and the full color palette are defined in `svelte-app/src/lib/theme.ts` (`themeFonts`: STIX Two Text + Lato; `themeColors`: a named palette — navy, tan, blue, yellow, ocean, orange, etc.). There's also a `/theme` route (`svelte-app/src/routes/theme/`) that renders a live swatch/style reference — check it when picking colors or fonts instead of inventing new ones. Prefer these named tokens over raw hex values in new components.

## Conventions

- **Svelte 5 runes**, not the legacy `export let` / `$:` reactive syntax — match existing components' style.
- **TypeScript everywhere** — don't introduce untyped `.js` files in `src/`.
- Reusable UI primitives go in `src/lib/components/ui/` (e.g. `Button.svelte`).
- Run `yarn fmt` (Prettier, with `prettier-plugin-svelte`) before finishing a change in either app; run `yarn check` (svelte-app)  to catch type/lint errors.
- Don't add new dependencies casually — this is a small personal site; prefer using what's already installed (Tailwind v4, tailwind-variants, existing components) over pulling in new packages.

## Keeping docs in sync

This repo's READMEs (`README.md` at root, plus one in each of `svelte-app/` and `root/`) and this `AGENTS.md` describe the current structure, stack, and commands. If a change you're making is large enough to make any of that inaccurate, update the relevant doc(s) in the same change — don't leave them to drift. This includes:

- Adding, removing, or renaming a top-level folder, or changing one's purpose/status (e.g. `root/` finally being deleted)
- Adding/removing a dependency that changes the tech stack section, or changing the package manager
- Adding/renaming/removing a script in `package.json` (`yarn dev`, `yarn build`, etc.)
- Adding a new schema/section/component *pattern* worth documenting (not every single schema field — just new conventions)
- Renaming/moving the directories or files this file references (e.g. `src/lib/theme.ts`)

Small, routine changes (a new page using existing patterns, a new color in the palette, a bug fix) don't need doc updates. When in doubt, favor updating over leaving it stale.

## Things to avoid

- Don't edit, "modernize," or build features into `root/` — it's being deleted.
- Don't switch package managers or run `npm install` in either app.
