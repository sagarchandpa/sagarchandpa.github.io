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
