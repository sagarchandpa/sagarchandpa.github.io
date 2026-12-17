# Working glossary

[Learning home](README.md) · [Lesson 01](01-foundations/01-project-overview.md)

## Following a change

| Term | Meaning in this project |
| --- | --- |
| Repository | Files and their Git history, not necessarily a running website. |
| Working tree | Files currently checked out on disk, including any local edits. |
| Commit | A recorded snapshot with a message and links to its parent commits, if any. |
| Branch | A movable name pointing to a commit. Two branches can point to the same commit. |
| HEAD | Git’s current position, usually pointing to the checked-out branch. |
| Remote | A named connection to another repository. `origin` is a common name. |
| Remote-tracking reference | A local record such as `origin/main` of a remote branch’s known position, not a live query. |
| Upstream | The branch associated with a local branch for tracking and default operations. |
| Diff | A comparison between versions showing what changed. |
| Watcher | A local tool that imports an update ZIP as a Git change for review. |

## Creating the interface

| Term | Meaning in this project |
| --- | --- |
| DOM | The browser’s object representation of the document. Inspect it in the Elements panel. |
| Component | A reusable part of the interface. A React function component describes what to show for given inputs. |
| Props | Inputs supplied to a component by its parent. Treat them as read-only. |
| State | Information React retains for a component between renders, such as copy feedback. |
| Render | React calculates the desired UI. This need not result in a change to the DOM. |
| JSX / TSX | Syntax for describing elements inside JavaScript; `.tsx` is a TypeScript file that supports JSX. |
| Type check | Static analysis of whether code follows type rules. Not a runtime test. |
| Side-effect import | An import such as `import './index.css'` that loads a module for its effects without importing a value. |
| Declaration file (`.d.ts`) | A TypeScript file that describes types for code or assets without providing runtime implementation. |
| Ambient module declaration | A type declaration that tells TypeScript a module matching a name or pattern exists, such as Vite's declarations for CSS imports. |
| Vite client types | Vite-provided declarations for browser-side assets and APIs, included with `/// <reference types="vite/client" />`. |
| Fragment | The part of a URL after `#`, often identifying an element in the current document. |

## Delivering the site

| Term | Meaning in this project |
| --- | --- |
| Runtime | The environment executing code, such as a browser or Node.js. |
| Module | A unit of code with explicit imports or exports. |
| Dependency | A package other code relies on, directly or indirectly. |
| Package script | A named command defined in `package.json` and runnable via npm. |
| Lockfile | A record of resolved package versions that supports repeatable installations. |
| Development server | A local process serving the project while you edit it. |
| Build | The process of preparing deployable files; also used for the resulting output. |
| Artifact | A generated output, such as the production JavaScript bundle. |
| Deployment | Publishing the intended output to a hosting environment. |
| Static hosting | Serving existing files rather than running custom server code per request. The browser can still run interactive JavaScript. |

## Inspecting the environment

| Term | Meaning in this project |
| --- | --- |
| ECMAScript | The standardized language, distinct from browser or Node APIs. |
| Engine / V8 | Software that executes JavaScript. V8 is used in Chrome and Node.js. |
| Blink | Chromium’s rendering engine, including its DOM implementation. |
| Host binding | The connection that exposes a host capability to JavaScript. |
| TDZ | Temporal dead zone: a lexical binding exists but cannot yet be read. |
| jsdom | A library implementing parts of the web platform in Node.js, not a full layout engine. |
| Process | A running instance of a program, with a working directory and environment. |
| libuv | A library Node uses for event-loop and asynchronous I/O infrastructure. |
| CLI | Command-line interface: how a program accepts commands and options as text. |
| PATH | An ordered list of directories searched for external commands. |
| PATHEXT | Windows extensions used in executable discovery when an extension is omitted. |
| Shim | A small launcher that forwards a command and its arguments to the real tool. |
| Registry | A service providing package metadata and package downloads. |
| npx | A command for executing package binaries using npm’s execution machinery. |
| SemVer | A versioning convention using major, minor and patch numbers to communicate change. |
| LTS | Long-term support: a maintained release line, not a guarantee every patch is current. |
| engines | Package metadata describing supported runtime versions. |
| Dist-tag | A movable registry label such as `latest` that selects a package version. |
