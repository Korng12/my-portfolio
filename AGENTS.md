# Repository guidance

This repository contains a personal portfolio. The application lives in `frontend/` and uses Vue 3 single-file components, TypeScript, Vite, Vue Router, and Tailwind CSS.

## Development and verification

Run commands from `frontend/`:

- `pnpm install --frozen-lockfile` installs the locked dependencies.
- `pnpm dev` starts the development server.
- `pnpm build` runs `vue-tsc -b` and builds the production site. Use this to verify application changes.
- `pnpm preview` serves the production build locally.

CI uses Node 22 and deploys `frontend/dist` to GitHub Pages. There are currently no test or lint scripts in `package.json`.

## Project conventions

- `src/main.ts` initializes the app and router. `src/router/index.ts` routes through `src/layoutes/MainLayout.vue` to `src/views/HomeView.vue`, which assembles the page sections from `src/components/`.
- `@` resolves to `frontend/src`. Follow the existing Vue `<script setup lang="ts">` component style and preserve existing section anchor IDs when changing navigation or page structure.
- Consult `docs/system_styling.md` for the visual system, tokens, typography, and responsive patterns. Check the source for the current component structure: the documented section list can lag behind the implementation.
- Shared CSS tokens live in `src/assets/style/style.css`, are mapped in `tailwind.config.js`, and are imported through `src/style.css`. Prefer the existing semantic tokens and utilities; respect reduced-motion preferences for animations.
- Static public assets belong in `public/`; imported assets belong in `src/assets/`. Do not edit generated `dist/` or `node_modules/` files.
