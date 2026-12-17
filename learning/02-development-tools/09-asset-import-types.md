# 09 · Asset imports and TypeScript declarations

[Library](../README.md) · [Previous: React setup](08-react-setup.md) · [Glossary](../GLOSSARY.md)

**20–30 minutes · PowerShell and a text editor.** Goal: explain why `vite build` passed while `tsc --noEmit` reported TS2882 for the CSS import, and how Vite's client declarations resolve it.

## The symptom

The app entry file imports its stylesheet for its side effect:

```ts
import './index.css';
```

The browser does not receive a JavaScript value from this import. Vite processes the CSS and includes it in the development page or production assets.

During M6, these checks behaved differently:

- `npm run build` ran `vite build` and succeeded.
- `npm run typecheck` ran `tsc --noEmit` and reported:

```text
TS2882: Cannot find module or type declarations for side-effect import of './index.css'.
```

This was not a CSS syntax or runtime problem. TypeScript did not have a declaration telling it that this asset import is intentional.

## What is a side-effect import?

An import such as `import './index.css'` asks the toolchain to load a module for its effects, without importing a named/default value. These are also used for polyfills and modules that register behavior.

Historically, TypeScript silently ignored unresolved side-effect imports. That could hide a typo such as `import './indxe.css'`. TypeScript 5.6 introduced the `noUncheckedSideEffectImports` option; TypeScript 6.0 changed its default to `true`, and the stricter behavior is present in the TypeScript 7 toolchain used here. Now a side-effect import must resolve to a source module or have a matching type declaration.

This stricter check is useful: it catches misspelled paths. But a bundler asset like CSS also needs to be declared to TypeScript.

## Why the production build passed

Vite and TypeScript have different jobs:

- **Vite** understands CSS imports and turns the stylesheet into browser assets.
- **TypeScript (`tsc`)** checks TypeScript source and declarations; it does not bundle CSS.

Our `build` script runs `vite build`; our separate `typecheck` script runs `tsc --noEmit`. A successful Vite build is not proof that the typecheck passed. Run both as separate release checks.

## The fix: Vite client types

Vite supplies client-side declarations for static asset imports, including CSS. The project now has `src/vite-env.d.ts`:

```ts
/// <reference types="vite/client" />
```

This triple-slash reference loads Vite's declarations into the TypeScript program. Our `tsconfig.json` includes `src`, so TypeScript sees this file automatically. It changes no browser behavior and emits no JavaScript.

Avoid turning off `noUncheckedSideEffectImports` just to silence TS2882. That would also make genuinely misspelled side-effect imports easier to miss.

## Try it

1. Run `npm run typecheck`; it should finish with no errors now that `src/vite-env.d.ts` is included.
2. In `src/main.tsx`, temporarily change `./index.css` to a misspelled filename such as `./indxe.css`.
3. Run `npm run typecheck` and observe the unresolved import error.
4. Restore the correct path, then run `npm run typecheck` again.
5. Run `npm run build` separately. Explain why these two commands test different parts of the toolchain.

## Checkpoint

- [ ] I can define a side-effect import.
- [ ] I can explain why Vite can build CSS while `tsc` still needs its types.
- [ ] I can explain why checking unresolved side-effect imports catches typos.
- [ ] I can explain what `/// <reference types="vite/client" />` adds and why it has no runtime effect.
- [ ] I know to run both the typecheck and production build.

[TypeScript 5.6 release notes: `noUncheckedSideEffectImports`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-6.html#the--nouncheckedsideeffectimports-option) · [TypeScript 6.0 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html#simple-default-changes) · [Vite: Client Types](https://vite.dev/guide/features.html#client-types)
