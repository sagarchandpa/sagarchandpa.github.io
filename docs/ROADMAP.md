# Delivery roadmap

[Home](../README.md) · [Brief](PROJECT_BRIEF.md) · [Study topics](../learning/ROADMAP.md)

**M0.1 completed:** Watcher finished the documentation import and the commit reached `main`. **M0.2 assessment completed:** the local checks below inform the [tooling lessons](../learning/README.md). **M1.1 completed:** npm project manifest and repository ignore rules initialized. **M1.2 completed:** Vite dev server and a minimal ES module entry added. **M1.3 completed:** TypeScript configuration and type checking added. **M1.4 completed:** React and JSX tooling added. **M2 completed:** first real component rendered (Sagar wordmark + introduction). **M3 completed (baseline):** dark base theme, page sections, and native navigation. **M4 completed:** verified work/experience/skills content and contact details. **M5 completed:** contact copy action with accessible feedback and fallback. **M6 completed:** release review; typecheck/build pass and Sagar approved the page visually. **M7 in progress:** GitHub Pages deployment setup.

- Windows PowerShell 5.1 (64-bit), VS Code 1.150.0, Node.js 24.16.0, npm and npx 11.13.0 responded successfully. Git listed the ten M0.1 documents and a clean working tree.
- On 2026-12-13, registry queries reported Vite 8.4.2 and create-vite 9.4.0. Both declared Node `^20.19.0 || >=22.12.0`. Node 24.16.0 satisfies the latter range. The npm major-update notice does not change that result.
- These are observations, not pinned dependencies. No scaffolding, installation or build was performed. Before installing packages, agree on exact tooling and recheck requirements if versions change.

Work from top to bottom. Each row depends on the previous review; split a row into separate commits whenever it contains independently reviewable changes.

| Stage | Outcome | Evidence before continuing |
| --- | --- | --- |
| M0.1 · Documentation | A navigable plan and first lesson | Ten Markdown files; links resolve; no runnable project or installation required |
| M0.2 · Environment assessment | Know what tools are available | Record local Node.js and npm availability, check compatibility with the selected Vite version and agree on any installation separately |
| M1 · Minimal setup | A local React and TypeScript starting point | Start and stop the development server, identify entry files, run the actual type check and production build |
| M2 · First component | Render the Sagar wordmark and introduction | Trace content from source to browser and explain how a typed prop changes output |
| M3 · Page structure | Dark layout and native navigation | Follow fragment links by keyboard; inspect focus, zoom and narrow widths |
| M4 · Work and background | Verified project, experience and skills content | Confirm source links and contributions; omit missing demo and resume actions |
| M5 · Contact | Direct email and copy feedback | Test success, clipboard rejection and manual copy fallback |
| M6 · Release review | Accessible, accurate build | Review heading structure, contrast, metadata, links, runtime errors and output contents |
| M7 · Publish | GitHub Pages serves the approved build | Verify the public root, assets, refresh and contact links in a fresh browser session |

## Later, when prerequisites exist

- Review Resume Builder source before writing a case study; solve direct URL loading before adding a dedicated page.
- Verify a finished resume and updated professional links before exposing them.
- Add writing when a reproducible lesson is worth publishing. Reconsider a light theme only with a contrast and preference-testing plan.

Prioritize a usable release over expanding the feature list.
