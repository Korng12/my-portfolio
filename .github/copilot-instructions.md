# Repository Instructions

## Project and package workflow

- The application is in `frontend/`. Run package commands from that directory.
- Use pnpm and the committed `frontend/pnpm-lock.yaml`:
  - Install dependencies: `pnpm install --frozen-lockfile`
  - Start the Vite development server: `pnpm dev`
  - Create a production build: `pnpm build`
  - Preview a completed build: `pnpm preview`
- `pnpm build` runs `vue-tsc -b` before `vite build`; it is the available type-check/build validation.
- There is currently no test runner, test script, lint script, or lint configuration in `package.json`. Do not invent a `pnpm test` or `pnpm lint` command. A single-test command cannot be provided until a test framework is added.
- GitHub Actions uses Node 22 and pnpm on pushes to `main`; the workflow runs `pnpm install --frozen-lockfile`, `pnpm build`, and deploys `frontend/dist` to GitHub Pages.

## Architecture

- This is a single-page Vue 3 portfolio application built with TypeScript, Vite, Vue Router, Tailwind CSS, and PostCSS.
- `frontend/src/main.ts` creates the Vue app, registers the router, and mounts `App.vue`.
- `App.vue` contains only a `RouterView`; routing is defined in `frontend/src/router/index.ts`.
- The current route tree has `/` using `MainLayout.vue`, whose child route renders `HomeView.vue`.
- `HomeView.vue` assembles the page from page-section components under `frontend/src/components/` in narrative order: header, hero/profile, capabilities, about, experience, featured projects, education, tech stack, and footer.
- Components use Vue SFC `<script setup lang="ts">` composition with templates and occasional scoped styles.
- Route components and layout components are lazy-loaded with dynamic `import()`.
- Static visual assets are under `frontend/src/assets/`; import application assets through the `@` alias, as `Profile.vue` does for `hero.png`.
- The reusable `BrandWordmark.vue` is used in the header and footer; the `MK` monogram SVG in `frontend/public/` is used for favicon and social-preview metadata.

## Conventions and configuration

- Use `@/` for imports from `frontend/src`; it is configured in `frontend/vite.config.ts` and mapped in `frontend/tsconfig.app.json`.
- Keep section-level UI in `frontend/src/components/` and route-level composition in `frontend/src/views/`.
- The page is primarily a static, section-based portfolio. Navigation links target section IDs such as `#home`, `#about`, `#projects`, `#experience`, and `#contact`; preserve matching IDs when changing section names or structure.
- Styling is Tailwind-first. Shared theme values are exposed as CSS custom properties in `frontend/src/assets/style/style.css` and connected to Tailwind theme keys in `frontend/tailwind.config.js`.
- Use the existing semantic Tailwind color utilities rather than introducing ad hoc palette values:
  - `bg-background`, `bg-surface`
  - `bg-accent`, `bg-soft-accent`
  - `text-text-primary`, `text-text-secondary`, `text-text-tertiary`, `text-text-inverse`, `text-accent`
  - `border-color-border`
- The visual direction is warm editorial minimalism: warm cream background, white surfaces, charcoal text, restrained orange accent, serif display typography, and generous whitespace. Do not introduce gradients, glass effects, floating decorations, or dashboard-style cards.
- Typography uses Lora for editorial headings and wordmarks, Inter for interface/body text, and IBM Plex Mono for labels and metadata. The Google Fonts stylesheet is loaded in `frontend/index.html`; these fonts must not be replaced with unrelated families.
- Use `simple-icons` for recognizable technology/social brand marks and `@lucide/vue` for general interface icons; use a neutral Lucide icon when a brand mark is unavailable.
- Global Tailwind entrypoint CSS is `frontend/src/style.css`; it imports the shared custom properties/style file before Tailwind layers.
- Responsive changes follow the existing `md` and `lg` utility breakpoints and mobile-first class patterns.
