# Study roadmap

[Learning home](README.md) · [Glossary](GLOSSARY.md) · [Project milestones](../docs/ROADMAP.md)

**Available: 15 lessons** in the [lesson library](README.md). Try one study session at a time:

1. **Trace execution.** Review the [first import](01-foundations/01-project-overview.md), then predict the [runtime probes](01-foundations/02-javascript-runtimes.md) before running them.
2. **Trace a command.** Inspect a [Node process](02-development-tools/01-nodejs.md), distinguish [npm from npx](02-development-tools/02-npm-and-npx.md) and identify the [PowerShell launcher](02-development-tools/03-environment-and-path.md).
3. **Make a compatibility decision.** Use the [version-range exercise](02-development-tools/04-semantic-versioning.md) to justify keeping or replacing a tool. Explain why a passing version check does not prove a build will work.
4. **Read the manifest.** Open the [package manifest lesson](02-development-tools/05-package-json.md) alongside `package.json` and `.gitignore`. Explain why `node_modules/` is ignored and why a lockfile will matter later.
5. **Run the dev server.** Follow the [Vite and ES modules lesson](02-development-tools/06-vite-and-es-modules.md). Install dependencies, start `npm run dev`, change `src/main.js`, then build and preview.
6. **Check types.** Follow the [TypeScript basics lesson](02-development-tools/07-typescript-basics.md). Run `npm run typecheck`, break the null check on purpose, then fix it.
7. **Render a component.** Follow the [React setup lesson](02-development-tools/08-react-setup.md). Trace how `index.html` loads `main.tsx`, how `createRoot` mounts the app, and how `App` returns JSX.
8. **Change a prop.** Follow the [first component lesson](03-react/01-first-component.md). Edit a prop in `App.tsx`, observe the UI change, then try a wrong prop type and read the TypeScript error.
9. **Model content.** Follow the [typed content lesson](03-react/02-typed-content.md). Add a test project without a source URL and confirm the UI omits the link instead of rendering a fake one.
10. **Copy email.** Follow the [copy email lesson](03-react/03-copy-email.md). Test successful copying, keyboard use, and failure feedback while keeping the mailto link available.
11. **Explain asset types.** Follow the [asset-import lesson](02-development-tools/09-asset-import-types.md). Compare `npm run typecheck` with `npm run build`, then explain how `src/vite-env.d.ts` makes Vite's asset types visible to TypeScript.
12. **Switch themes.** Follow the [theme-switcher lesson](03-react/05-theme-switcher.md). Trace the initial dark state to the root `data-theme` attribute and test focus, links, cards, and controls in both palettes.

| When | Learn | Practice and explain |
| --- | --- | --- |
| First import | Git snapshots, branches, upstreams and review | Identify exactly what changed in a commit. Why might a clean branch still differ from main? |
| Tool assessment | Node.js, npm, versions and compatibility | Distinguish an unavailable command from an incompatible version. |
| First build | Modules, package scripts, lockfiles, Vite and type checking | Trace one entry file. Why can code run in development and still fail a type check? |
| Asset imports | Side-effect imports, ambient declarations and Vite client types | Explain the CSS TS2882 error. Why did `vite build` pass when `tsc --noEmit` failed? |
| First component | React, JSX, TSX, functions and props | Predict what changes when the same component gets a different title. |
| Navigation | Semantic landmarks, fragment links, CSS color roles and focus | Use only a keyboard to reach a section. Explain why a link is preferable to a click handler here. |
| Theme switching | React state, effects, data attributes, CSS custom properties and contrast | Test both palettes with keyboard focus; refresh and confirm the chosen dark-by-default behavior. |
| Project list | JavaScript array methods, TypeScript object types, optional fields, keys and conditional rendering | Model a project without a demo. Explain why a missing link is better than a disabled fake link. |
| Copy email | Browser APIs, promises, event handlers, React state and accessible feedback | Predict the interface after permission denial. Distinguish content from temporary state. |
| Quality review | Type checks, behavior tests, accessibility and performance | Identify a broken behavior that passes a type check and design a test for it. |
| Publishing | Static assets, GitHub Actions jobs/artifacts, deploy permissions and caching | Trace a push to `main` through checks, `dist/`, the Pages artifact and deployment; explain why this user-site repo uses the root base path. |

## Look up one topic at a time

- Tooling: [Node.js introduction](https://nodejs.org/en/learn/getting-started/introduction-to-nodejs) and [Vite guide](https://vite.dev/guide/).
- Types: [TypeScript for JavaScript programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html).
- Interfaces: [React: Your First Component](https://react.dev/learn/your-first-component), then [Thinking in React](https://react.dev/learn/thinking-in-react).
- Interactions: [MDN: Clipboard.writeText](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText) and [React: State as a Snapshot](https://react.dev/learn/state-as-a-snapshot).
- Publishing: [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) and [Vite: Static Deploy](https://vite.dev/guide/static-deploy.html#github-pages).

Later topics such as data fetching, effects, generics and routing belong where an actual requirement makes their trade-offs visible. Do not add them just to complete a checklist.
