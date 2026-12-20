# svelte-app

The live site: [andrewtrichter.com](https://www.andrewtrichter.com/). SvelteKit + Svelte 5 frontend styled with Tailwind CSS v4.

## Structure

- **`src/routes/`** — pages, including the homepage, creative projects, and the theme reference.
- **`src/lib/components/ui/`** — plain reusable UI primitives (e.g. `Button`).
- **`src/lib/assets/images/`** — local image assets. Use Svelte's `enhanced:img` for local raster images displayed on pages; Vite generates responsive AVIF/WebP variants at build time.
- **`src/lib/theme.ts`** — brand fonts (STIX Two Text, Lato) and the named color palette. Prefer these tokens over raw hex values.

## Commands

Uses **Yarn 4** (via Corepack) — not npm, not Yarn 1 (which has a tar bug on Node 22).

```sh
yarn install
yarn dev             # dev server (add -- --open to open a browser tab)
yarn build            # production build
yarn preview          # preview the build
yarn check            # svelte-kit sync + svelte-check (type checking)
yarn fmt / fmt:check  # prettier
```

**One-time setup**, so plain `yarn` resolves to Yarn 4:

1. Remove any global Yarn: `npm uninstall -g yarn` (and `brew uninstall yarn` if installed via Homebrew).
2. `corepack enable` — this installs a `yarn` shim that uses the version pinned in this repo.
3. Open a new terminal (or run `hash -r`) so your shell picks up the right `yarn`.
4. Confirm with `which yarn` — it should resolve under your Node path, not `/usr/local/bin` or Homebrew's.

## Deploying

Currently on `@sveltejs/adapter-auto`, which auto-detects common platforms. If deploying somewhere it doesn't support, swap in the platform-specific [adapter](https://svelte.dev/docs/kit/adapters).

## Adding a page

Create a route under `src/routes/` and reuse components from `src/lib/components/` where useful. Keep content in TypeScript or Svelte files and images in `src/lib/assets/images/`.
