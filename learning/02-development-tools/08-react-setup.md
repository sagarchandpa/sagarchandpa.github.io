# 08 · React setup

[Library](../README.md) · [Previous: TypeScript basics](07-typescript-basics.md) · [Glossary](../GLOSSARY.md)

**20–30 minutes · PowerShell and a text editor.** Goal: understand what React, ReactDOM, JSX, and the Vite React plugin do — and how a component ends up on the screen.

## What changed in M1.4

M1.3 gave us TypeScript and a plain DOM update:

```ts
app.textContent = '...';
```

M1.4 adds React. Now the UI is described as components, and React updates the DOM for us.

```text
index.html
  └─ loads src/main.tsx
       └─ creates a React root in #root
            └─ renders <App />
                 └─ App returns JSX (UI description)
```

## Dependencies: runtime vs dev

`package.json` now has two dependency groups:

```json
"dependencies": {
  "react": "^19.3.1",
  "react-dom": "^19.3.1"
},
"devDependencies": {
  "@types/react": "^19.3.4",
  "@types/react-dom": "^19.3.0",
  "@vitejs/plugin-react": "^6.3.1",
  "typescript": "^7.0.2",
  "vite": "^8.4.3"
}
```

- **`react`** — the UI library (components, hooks, rendering model).
- **`react-dom`** — connects React to the browser DOM (`createRoot`).
- **`@types/*`** — TypeScript type definitions for React APIs.
- **`@vitejs/plugin-react`** — Vite plugin that enables React/JSX transformation.

`react` and `react-dom` are normal dependencies because they are part of the app’s runtime code. The types and plugin are development/build tools.

## The config files

### `vite.config.ts`

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

This tells Vite to use the React plugin. The plugin handles JSX/React-specific transformation during dev/build.

### `tsconfig.json`

We added one important option:

```json
"jsx": "react-jsx"
```

This tells TypeScript how to understand JSX syntax. `react-jsx` uses the modern React JSX transform, so we don’t need `import React from 'react'` in every file just to write JSX.

## The entry files

### `index.html`

```html
<div id="root"></div>
<script type="module" src="/src/main.tsx"></script>
```

The browser loads `main.tsx` as a module. The `#root` div is where React will render.

### `src/main.tsx`

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root container #root was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

Read it top to bottom:

1. Import React tools and our `App` component.
2. Find the real DOM element with id `root`.
3. Throw a clear error if it’s missing (TypeScript likes this because `getElementById` can return `null`).
4. Create a React root and render `<App />` inside `<StrictMode>`.

`StrictMode` is a development helper. It doesn’t change the visual UI, but it helps React surface certain problems during development.

### `src/App.tsx`

```tsx
function App() {
  return <p>Portfolio setup: React is running.</p>;
}

export default App;
```

This is a **component** — a function that returns UI (JSX). It’s intentionally small. M1.5 will replace it with the real first portfolio component.

## What JSX is (and is not)

JSX looks like HTML inside JavaScript/TypeScript:

```tsx
return <p>Portfolio setup: React is running.</p>;
```

But it’s not HTML. It’s syntax that gets transformed into JavaScript function calls. React uses that description to decide what the DOM should look like.

This is why we needed:
- TypeScript to understand JSX (`"jsx": "react-jsx"`)
- Vite/React plugin to transform JSX during dev/build

## Run and verify

After `npm install`:

```powershell
npm run typecheck
npm run dev
npm run build
```

You should see the placeholder text in the browser. The real check is not only “it shows text” — also confirm typecheck passes and build passes.

## Checkpoint

- [ ] I can explain the difference between `react` and `react-dom`.
- [ ] I can explain why the React plugin is needed.
- [ ] I can explain what `createRoot(...).render(...)` does.
- [ ] I can explain why `jsx: "react-jsx"` is in `tsconfig.json`.
- [ ] I know `App.tsx` is a temporary placeholder for M1.5.

## Interview rehearsal

**“Why is React a dependency but @types/react a devDependency?”** Answer: React code is used by the application at runtime; TypeScript types are only used during development/type checking and are not runtime code in the browser.

[React: Quick Start](https://react.dev/learn) · [React DOM: createRoot](https://react.dev/reference/react-dom/client/createRoot) · [Vite React plugin](https://github.com/vitejs/vite-plugin-react)

**Next:** render the first real component (M1.5) — Sagar wordmark and introduction.
