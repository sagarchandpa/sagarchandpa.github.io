# 06 · Vite and ES modules

[Library](../README.md) · [Previous: The package manifest](05-package-json.md) · [Glossary](../GLOSSARY.md)

**20–30 minutes · PowerShell, browser, and a text editor.** Goal: understand what Vite does, why we installed it as a dev dependency, and how a browser loads a JavaScript module.

## The problem Vite solves

We want to build a portfolio with React and TypeScript. But there are two practical gaps:

1. **During development** we need a fast way to open the project in a browser and see changes as we edit.
2. **For deployment** we need static files (HTML, CSS, JavaScript, assets) that GitHub Pages can serve.

Vite is the tool we use for both jobs.

```text
Development                          Production
----------                          ----------
source files                        source files
(index.html, src/*)                 (index.html, src/*)
      │                                   │
      ▼                                   ▼
Vite dev server                     Vite build
(serves files locally,              (transforms/bundles into
 updates on change)                  deployable static files)
      │                                   │
      ▼                                   ▼
browser on localhost                dist/  → GitHub Pages
```

Vite is a **development tool**. Visitors do not run Vite. They receive the built files.

## Why a dev dependency?

In Lesson 04 we separated project tools from global machine tools. In Lesson 05 we added `package.json` but no dependencies.

Now `package.json` declares Vite:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview"
},
"devDependencies": {
  "vite": "^8.4.3"
}
```

`devDependencies` means “needed to develop/build this project, not needed as application runtime code on a server.” Vite fits that category.

The `^8.4.3` version range means “8.4.3 or higher, but below 9.0.0” (the same SemVer rule from Lesson 06). The exact installed version will be recorded in `package-lock.json` after `npm install`.

## What `npm install` creates

After the M1.2 files are in place, run this from the repository root:

```powershell
npm install
```

This reads `package.json`, resolves dependencies, downloads them, and creates:

| Result | Commit it? | What it is |
|---|---|---|
| `node_modules/` | No | Installed packages on your machine. Large and reproducible. |
| `package-lock.json` | Yes | Exact resolved dependency tree (including Vite's dependencies). |

If `npm install` completes, you should see a `node_modules/` folder and a `package-lock.json` file. The `.gitignore` already excludes `node_modules/`.

**Why commit the lockfile?** It records the exact versions that were actually installed. On another machine (or later), npm can install the same resolved tree. Without it, two installs might resolve slightly different compatible versions.

## The files Vite uses

M1.2 adds two small source files:

```text
portfolio/
  index.html      ← HTML entry point
  src/
    main.js       ← JavaScript module
```

### `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sagar Chandpa — Frontend Developer</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

Two lines matter most:

- `<div id="app"></div>` — an empty container. JavaScript will put content inside it.
- `<script type="module" src="/src/main.js"></script>` — tells the browser to load `main.js` as an ES module.

`type="module"` is important. It lets the browser treat the file as a module (supporting `import`/`export` and module loading rules). Vite also uses ES modules as the core development model.

### `src/main.js`

```js
const app = document.querySelector('#app');

app.textContent = 'Portfolio setup: Vite is running.';
```

This finds the `#app` element and sets its text. It is a temporary smoke test, not the real portfolio UI. Its job is to prove that the HTML, module script, and Vite dev server all work together.

## Run it locally

Start the dev server:

```powershell
npm run dev
```

`npm run dev` looks up the `dev` script in `package.json` and runs `vite`. Vite starts a local server and prints a local URL (usually `http://localhost:5173/`). Open that URL in your browser.

You should see:

```text
Portfolio setup: Vite is running.
```

While the server is running, edit `src/main.js` (for example change the message), save, and watch the browser update. Then stop the server with `Ctrl + C` in the terminal.

## Build and preview

The dev server is for development. A production build is a different step:

```powershell
npm run build
```

This creates a `dist/` folder with static files prepared for deployment. `dist/` is generated output, so `.gitignore` excludes it.

To preview the built output locally:

```powershell
npm run preview
```

This serves the built `dist/` files. It is useful for checking the production output, but it is not the same as the dev server.

## What to notice

- **`npm run dev` does not mean “run React”.** It runs the `dev` script from `package.json`. Right now that script runs Vite.
- **The browser loaded a module.** `index.html` referenced `/src/main.js` with `type="module"`.
- **Vite is local to the project.** It was installed from `package.json`, not as a global command.
- **No React, no TypeScript yet.** We are building the toolchain one layer at a time.

## Common confusion

| Confusion | Clearer way to think about it |
|---|---|
| “Vite is my website.” | Vite helps build/serve the website during development. The deployed site is static files. |
| “I installed Vite, so it’s done.” | Installing makes the tool available. We still need to run and verify it. |
| “`node_modules` should be committed.” | No. It’s reproducible from `package.json` + `package-lock.json`. |
| “Dev server and build are the same.” | Dev server is for editing. Build produces deployable output. |

## Checkpoint

- [ ] I can explain what Vite does in development and in build.
- [ ] I can explain why Vite is a dev dependency.
- [ ] I can explain what `npm install` created.
- [ ] I can explain why `package-lock.json` matters.
- [ ] I can run `npm run dev` and see the smoke-test message.
- [ ] I know this is not the real portfolio UI yet.

## Interview rehearsal

**“Why use Vite instead of opening the HTML file directly?”** Mention the dev server, module workflow, and the future need to transform TypeScript/JSX before the browser gets production files. Also mention that a deployment build is a separate step from the dev server.

[Vite guide](https://vite.dev/guide/) · [MDN: JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) · [npm install](https://docs.npmjs.com/cli/v11/commands/npm-install)

**Next:** introduce TypeScript (M1.3) so the project can check types before we add React components.
