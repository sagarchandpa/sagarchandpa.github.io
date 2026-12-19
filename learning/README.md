# Learn through the portfolio

[Project home](../README.md) · [Study roadmap](ROADMAP.md) · [Glossary](GLOSSARY.md)

**Start here:** [Lesson 01 — From source code to a visitor’s browser](01-foundations/01-project-overview.md). No installation required.

## Lesson library

| Lesson | Question to answer | Time |
| --- | --- | --- |
| [01 · Project overview](01-foundations/01-project-overview.md) | What happens between a commit and a browser visit? | 25–40 min |
| [02 · JavaScript runtimes](01-foundations/02-javascript-runtimes.md) | Why does `typeof document` work in Node.js? | 15 min |
| [03 · Node.js](02-development-tools/01-nodejs.md) | What exactly starts when I run `node`? | 15 min |
| [04 · npm and npx](02-development-tools/02-npm-and-npx.md) | How can two projects use different Vite versions? | 15 min |
| [05 · PowerShell and PATH](02-development-tools/03-environment-and-path.md) | Why do two commands report different launchers? | 10 min |
| [06 · Version ranges](02-development-tools/04-semantic-versioning.md) | Does this Node.js version satisfy both tools? | 15 min |
| [07 · The package manifest](02-development-tools/05-package-json.md) | What does `package.json` do for a project? | 15 min |
| [08 · Vite and ES modules](02-development-tools/06-vite-and-es-modules.md) | What does Vite do, and how does a browser load a module? | 20–30 min |
| [09 · TypeScript basics](02-development-tools/07-typescript-basics.md) | What does TypeScript catch that JavaScript does not? | 20–30 min |
| [10 · React setup](02-development-tools/08-react-setup.md) | How does a React component end up on the screen? | 20–30 min |
| [11 · Your first component](03-react/01-first-component.md) | How do typed props change what a component renders? | 20–30 min |
| [12 · Typed content and honest UI](03-react/02-typed-content.md) | How do you render real content without faking missing data? | 20–30 min |
| [13 · Copy email with useful feedback](03-react/03-copy-email.md) | How should an interface handle clipboard success and failure? | 20–30 min |
| [14 · Asset imports and TypeScript declarations](02-development-tools/09-asset-import-types.md) | Why can Vite build CSS while `tsc` reports an import error? | 20–30 min |
| [15 · A dark/light theme switcher](03-react/05-theme-switcher.md) | How can one state value switch the page palette accessibly? | 20–30 min |

**Returning after the theme-switcher feature?** Lessons 07–15 cover setup, React content, browser interactions, asset types, and CSS themes. Lesson 15 traces React state to the page’s `data-theme` and color variables.

## Pick a session

- **10 minutes:** Trace the diagram in Lesson 01. Close it and name one job each for React, TypeScript and Vite.
- **25 minutes:** Read the lesson, predict the Git output and try the read-only inspection. Compare your observations with the explanation.
- **45 minutes:** Complete the exercises, check your reasoning and follow one official reference. Explain the result aloud without notes.

## How to use a lesson

1. Start with the problem. Write down what you expect before looking at the answer.
2. Read one section and inspect the corresponding project artifact if it exists. Planned examples are labeled; they are not instructions to install anything.
3. Change one assumption: what if the visitor opens a deep link directly, or the clipboard request fails?
4. Explain the behavior in plain language, then use the glossary to make the explanation precise.
5. Keep a private note with the lesson, last section and one unresolved question. Resume there next time.

A topic is ready to revisit in practice when you can predict an outcome, explain why it happens and name one way to verify it. The [delivery roadmap](../docs/ROADMAP.md) tracks project outcomes, not personal proficiency.
