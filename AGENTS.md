# AGENTS.md

This file provides guidance to AI coding agents (OpenCode and others) when working with code in this repository.

This is the marketing landing page for Quark, a modern fork of the Atom editor. It is a single static page built with React 19, TypeScript and Vite. There is no router, state management or backend. `README.md` is still the unmodified Vite template and says nothing about this project.

## Commands

Use pnpm.

- `pnpm dev`: start the dev server
- `pnpm lint`: run ESLint
- `pnpm build`: type-check, build and prerender into `dist/`
- `pnpm preview`: serve the built `dist/`

There is no test suite. Run `pnpm lint` and `pnpm build` to check a change. The dev server does not type-check or prerender, so a page that works in `pnpm dev` can still fail to build.

## Rendering and build

The page is prerendered to static HTML, then hydrated in the browser:

1. `vite build` produces the client bundle in `dist/`.
2. A second `vite build --ssr` compiles `src/entry-server.tsx` to `dist/server/`.
3. `prerender.mjs` calls its `render()`, injects the HTML into `dist/index.html`, and deletes `dist/server/`.

`src/main.tsx` hydrates when `#root` already has content (production) and does a normal client render when it is empty (dev).

This has a few consequences:

- Components also render in Node during the build. Don't use `window`, `document` or other browser APIs while rendering; use effects or event handlers.
- Render output must be the same on the server and the client. Dates, random values or viewport checks during render cause hydration mismatches.
- `prerender.mjs` looks for the exact string `<div id="root"></div>`. If that markup changes in `index.html`, the build still succeeds but ships an empty page.
- `src/main.tsx` and `src/entry-server.tsx` must render the same tree. A provider or wrapper added to one has to be added to the other.

`vite.config.ts` sets `base: './'` so the site works from a GitHub Pages subpath. Reference files in `public/` with relative paths in components (`./editor-overview.png`, not `/editor-overview.png`), because Vite does not rewrite paths in JSX strings.

The React Compiler is enabled, so don't add `useMemo`, `useCallback` or `memo` by hand for performance.

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. `dist/` is gitignored; don't commit it.

## Component architecture

`src/App.tsx` only composes the page. Don't put markup or copy in it. Everything else lives in `src/components/`:

- `layout/`: the page header and footer
- `sections/`: one component per page section. Each holds its own copy and data, with repeated items in arrays at the top of the file.
- `ui/`: reusable building blocks that take content through props and know nothing about specific sections

Values used across components, such as the GitHub URL, go in `src/constants.ts`.

Conventions:

- Use named exports, one public component per file. ESLint's `react-refresh` rule rejects component files that also export functions or objects, so put shared helpers and data in their own files.
- Check `ui/` before writing new markup. If a pattern appears in a second section, move it to `ui/`.
- Change how a `ui/` component looks by adding a typed variant prop (`variant`, `tone`, `layout`), not by passing in `className` or overriding its styles from a section.
- A typical feature section is `FeatureSection` > `SectionIntro` > content. The `id` passed to `FeatureSection` is the anchor target for links in `Header.tsx` and `Hero.tsx`, so keep them in sync.
- Render app screenshots with `Screenshot`, or a component that wraps it (`AppWindow`, `FeatureCard`). It hardcodes the 2880x1758 size shared by every screenshot in `public/`, which prevents layout shift. New screenshots should match that size. Images lazy-load by default; only the hero image is loaded with priority.

## Styling

The site uses plain CSS with BEM-style class names. There are no CSS modules, so class names are global.

- Each component imports a CSS file of the same name next to it, and its class names start with its own block name. Don't style another component's classes.
- Put a component's media queries at the bottom of its own CSS file. Styles are desktop-first with `max-width` breakpoints; reuse the existing ones (1100, 900, 720, 640 and 420px).
- `src/index.css` holds the design tokens (CSS custom properties on `:root`), the element reset and a few utilities such as `.container`. Use the tokens for colors where one exists.
- `src/main.tsx` imports `index.css` before `App` so that component styles can override the base styles. Keep that order.
- Only weights 300, 400 and 600 of Open Sans are loaded (in `index.html`), and `font-synthesis` is off. Other weights won't render as expected.
