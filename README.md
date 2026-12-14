# React UI Interview Practice

A small React + Vite workspace for practicing frontend interview exercises with React or browser-native JavaScript.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`). Vite hot-reloads changes as you work.

Before sharing a solution, run the available checks:

```sh
npm run lint
npm run build
```

To serve the production build locally, run `npm run preview` after `npm run build`.

## Workspaces

- React: open `http://localhost:5173/react-based/`. The seven challenges are isolated under `react-based/components/` in `autocomplete/`, `carousel/`, `tabs-accordion/`, `kanban/`, `file-tree/`, `overlays/`, and `rating-game/`.
- Pure JavaScript: open `http://localhost:5173/pure-js/`. Edit `pure-js/main.js`, `index.html`, and `style.css`. This page uses native browser JavaScript and does not load React.
- Workspace chooser: open `http://localhost:5173/`.

The pure-JavaScript workspace starts blank. The React workspace opens a navigator for seven isolated component challenges; each implementation and stylesheet lives in its own folder.

The React and pure-JavaScript workspaces are separate Vite entry points and are both included in production builds.
