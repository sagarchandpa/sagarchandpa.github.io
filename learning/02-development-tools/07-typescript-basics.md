# 07 · TypeScript basics

[Library](../README.md) · [Previous: Vite and ES modules](06-vite-and-es-modules.md) · [Glossary](../GLOSSARY.md)

**20–30 minutes · PowerShell and a text editor.** Goal: understand what TypeScript adds, why Vite and `tsc` have different jobs, and how strict type checking catches a real bug.

## What TypeScript is

TypeScript is JavaScript with a type system. You write TypeScript source (`.ts` / `.tsx`), and tools help you catch mistakes before the code runs.

TypeScript does two broad things:

1. **Checks types** — reports problems like “this value might be `null`” or “this function expected a number”.
2. **Emits/transpiles JavaScript** — produces JavaScript that a runtime can execute (depending on the tool/setup).

The important point: **type checking and running code are different steps**.

## Why Vite and `tsc` are both involved

Vite can transform TypeScript so the browser can run it during development/build. But Vite does **not** fail your build just because TypeScript found a type error.

That is why we add a separate typecheck command:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "typecheck": "tsc --noEmit"
}
```

- `vite` / `vite build` — serve or build the app.
- `tsc --noEmit` — run the TypeScript compiler in “check only” mode. It reports type errors but does not write output files.

`noEmit` matters because Vite is already responsible for the build output.

## The config: `tsconfig.json`

M1.3 adds a small `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "isolatedModules": true,
    "noEmit": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

| Option | Why it’s there |
|---|---|
| `target` | JavaScript version level TypeScript should assume for emitted/checked language features. |
| `lib` | Built-in type definitions to include (`DOM` gives browser types like `document`). |
| `module` / `moduleResolution` | Match modern ES module + bundler-based resolution (works well with Vite). |
| `strict` | Enables strict type checking. This is where a lot of real safety comes from. |
| `isolatedModules` | Helps ensure each file can be transpiled safely on its own (important for Vite-style tooling). |
| `noEmit` | Don’t write compiled files; just check. |
| `skipLibCheck` | Skip type-checking declaration files from dependencies for speed/simplicity. |
| `include` | Only check source files in `src/`. |

This is intentionally minimal. No React JSX settings yet.

## A real example: `null`

In M1.2 we had this JavaScript:

```js
const app = document.querySelector('#app');

app.textContent = 'Portfolio setup: Vite is running.';
```

In TypeScript, `document.querySelector()` may return `null` (if the element is not found). With `strict` mode, TypeScript will not let us ignore that possibility.

So M1.3 uses:

```ts
const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('App container #app was not found.');
}

app.textContent = 'Portfolio setup: Vite + TypeScript is running.';
```

What changed:

- `querySelector<HTMLDivElement>(...)` tells TypeScript we expect a `div` element (or `null`).
- The `if (!app)` guard handles the `null` case.
- After the guard, TypeScript knows `app` is not `null`, so `app.textContent` is safe.

This is the core value of TypeScript: make risky assumptions visible.

## Run it locally

After importing/approving the M1.3 files, install the new dependency:

```powershell
npm install
```

This updates `package-lock.json` because `typescript` was added to `devDependencies`. Commit that updated lockfile.

Then run:

```powershell
npm run typecheck
npm run dev
```

You should see the typecheck finish with no errors, and the dev server should show:

```text
Portfolio setup: Vite + TypeScript is running.
```

Also try a build:

```powershell
npm run build
```

## Experiment

Try breaking the code on purpose:

```ts
const app = document.querySelector<HTMLDivElement>('#app');
app.textContent = 'Oops';
```

Run:

```powershell
npm run typecheck
```

TypeScript should complain that `app` is possibly `null`. Undo the change after you see the error.

This is a good example of a bug caught before runtime.

## Checkpoint

- [ ] I can explain the difference between type checking and transpiling.
- [ ] I can explain why we run `tsc --noEmit`.
- [ ] I can explain why `querySelector` needs a null check in strict TypeScript.
- [ ] I can run `npm run typecheck` successfully.

## Interview rehearsal

**“If Vite already handles TypeScript, why run `tsc`?”** Answer: Vite transforms code for development/build, but TypeScript (`tsc --noEmit`) performs type checking. They solve different problems.

[TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) · [tsconfig reference](https://www.typescriptlang.org/tsconfig) · [Vite features](https://vite.dev/guide/features.html)

**Next:** introduce React (M1.4) and render the first component.
