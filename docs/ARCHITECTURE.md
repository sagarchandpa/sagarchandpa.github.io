# Architecture direction

[Home](../README.md) · [Decisions](DECISIONS.md) · [First lesson](../learning/01-foundations/01-project-overview.md)

**Status:** Planned. No application tree, dependencies, versions or build scripts exist at M0.1.

## Two environments

```text
Developer machine or build runner                Visitor
Node.js runs build tools                          Browser
  npm installs declared dependencies                ↑
  TypeScript checks source separately               │ HTTPS
  Vite builds HTML, CSS, JS and assets → GitHub Pages
```

The browser executes the built JavaScript, including React. GitHub Pages serves files; it does not run a custom Node.js application for each visitor. No private keys belong in browser-delivered code or static assets.

## Responsibility boundaries

| Concern | Intended owner | Example |
| --- | --- | --- |
| Document meaning | Semantic HTML via React | Section headings and real links |
| Repeated content | Local, typed data when repetition warrants it | Project title, status and optional demo URL |
| Rendering | React components | Omit the demo action when there is no URL |
| Appearance | CSS | Shared color roles, spacing and focus treatment |
| Transient interaction | The smallest component needing it | Copy action reports success only after the browser confirms it |
| Verification | Separate checks | Type check, production build and browser review |

Keep static content out of state. For example, the email address is content; the result of the last copy attempt is transient state. If clipboard access fails, the address must still be usable. Do not add global state or a server for this interaction.

## Navigation and deployment

Target: `https://sagarchandpa.github.io/` (planned, not a live-site claim). Begin with a page at `/` and fragment links such as `#work`. A fragment identifies a location in the loaded document, so the host does not need a separate file for each section.

Before adding `/projects/resume-builder/`, decide how that path resolves on a fresh request. Compare generating a static page with other routing strategies. Test a pasted URL, refresh, back navigation and an unknown route on a static host. Do not assume the development server behaves like Pages.

Only intended public build artifacts should be deployed. Repository Markdown is readable in a public repository independently of what is deployed.

## Decisions still open

- Tool versions and exact scripts after the environment assessment.
- CSS organization once a real component needs isolated styles.
- Test tooling when observable behavior appears.
- Publishing workflow, metadata rendering and deep links before release.

Introduce directories and dependencies when a concrete change needs them, not in anticipation of every possible feature.
