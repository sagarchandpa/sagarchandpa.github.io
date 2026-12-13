# Lesson 01 — From source code to a visitor’s browser

[Learning home](../README.md) · [Glossary](../GLOSSARY.md) · [Study roadmap](../ROADMAP.md)

**Time:** 25–40 minutes · **Prerequisites:** Familiarity with HTML, CSS and JavaScript. No Node.js, npm or application setup required.

## Start with a puzzle

A developer has pushed a commit to GitHub. A colleague opens the intended website address but cannot see a portfolio. Could the push have worked?

Yes. A repository holds versions of files. A website needs something a browser can request and a host configured to serve it. At M0.1 we have project notes and a lesson, not a built interface. The distinction matters later, too: a push might trigger an automated deployment, but the build could fail after the push succeeds.

By the end, try to draw two paths from memory: how a change reaches GitHub and how an interface reaches a visitor. They overlap, but they are not the same path.

## 1. Follow the first real change

The repository began with an empty initial commit. An empty commit records a point in history even though it adds no project files. That gave Watcher a starting point for a branch. The first push created `main` on the remote and configured the local `main` branch to track `origin/main`.

```text
Initial state after that push

local main ────────┐
                   ├── initial commit
local origin/main ─┘

After an import, before merging (illustrative)

initial commit ───── documentation commit
      ↑                        ↑
     main                 agent branch
```

A branch is a name pointing to a commit, not a second folder full of files. Two names can point to the same commit and later diverge. `origin/main` is Git’s local record of the remote position. It can be out of date.

### Try it: inspect without changing anything

After a successful import, open PowerShell in the portfolio repository. Predict which branch holds the ten Markdown files, then run:

```powershell
git status
git log --oneline --decorate --all -5
git show --stat HEAD
```

- `status` reports the checked-out branch and local changes.
- `log` shows up to five recent commits across branches and the names attached to them.
- `show` summarizes the current commit. If `HEAD` is not the imported commit, locate the import in the report and use its actual commit ID instead of `HEAD`.

**Observation:** A clean working tree can coexist with new files on an agent branch that are not on `main`. Clean describes uncommitted work, not equality between branches. If you already merged, expect the branch labels to differ from the sketch.

Open the Markdown preview of the [repository README](../../README.md). Follow the link to the project brief and return to this lesson through the learning guide. This is a real usability check: a file can exist but still be unreachable through a broken relative link.

## 2. Start with familiar browser behavior

Imagine the future homepage has a **Work** link targeting a section with the ID `work`. HTML already provides this behavior. A link to `#work` identifies a location within the document. CSS handles layout and focus appearance. JavaScript is unnecessary for that basic jump.

Now consider a second requirement: **Copy email**. The browser must attempt to write to the clipboard. That operation can succeed or fail. The interface should tell the truth about the result.

| Moment | What the visitor should see |
| --- | --- |
| Before interaction | A readable address and a Copy email button |
| Request pending | No premature claim of success |
| Browser confirms success | Copied feedback |
| Browser denies permission | An explanation and a selectable address |

This small feature introduces a software design question: **which facts can change?** The address is content. The outcome of the last attempt is temporary information the interface must remember. That is a candidate for state.

In plain JavaScript, you might locate a button, register an event listener and update a text node in each outcome. In React, an event handler still calls the browser API. It updates state, and the component describes the feedback for that state. React calculates what the interface should look like and updates the DOM where needed.

React does not grant clipboard permission, replace HTML semantics or choose the right error message. Those responsibilities remain with the browser and the developer. For a single button plain JavaScript is a perfectly valid solution. The reason to use React here is to learn a pattern we can reuse as several pieces of UI depend on changing data.

## 3. Give each tool one job

Consider a future project card. Resume Builder might have source available but no live demo. The requirement is to show only links that exist.

| Question | Responsible layer |
| --- | --- |
| What facts describe this project? | Content: title, summary, source URL, optional demo URL |
| Can the demo URL be absent? | TypeScript can describe that possibility and flag unsafe use during checking |
| Should the demo link be rendered? | JavaScript logic in a React component |
| How does the link behave with a keyboard? | Native HTML link semantics, preserved by the component |
| Is the link readable on a dark background? | CSS plus actual contrast and browser checks |
| Does the destination really work? | A real navigation or link check, not a type annotation |

A URL can be a valid string and still lead to a missing page. Type checks rule out some mistakes; they do not prove that external facts are true.

### Where Node.js, npm and Vite fit

- **Node.js** runs JavaScript outside the browser. On a development machine it can run Vite and other tooling. It is not the browser’s DOM environment.
- **npm** installs the packages a project declares and can run named commands from its package manifest. A script name such as `dev` is a convention. To know what it does, inspect the actual script definition.
- **Vite** serves source modules during development and prepares production assets for publishing. It can transform TypeScript syntax into browser-executable JavaScript without proving that the types are correct. That is why a separate type check matters.
- **React** is an interface library. Its browser code runs as part of the delivered application, unlike the local development server.

There is no package manifest at M0.1. Do not run install, scaffolding or build commands for this exercise.

## 4. Trace the future website

```text
Development loop (planned)
Edit a source file → Vite development server → local browser
       ↑                                            │
       └──────── inspect the result and revise ─────┘

Publishing path (planned)
Reviewed source → type check and build → publish selected artifacts
                                                  │
                                                  ▼
Visitor requests a URL ───────────────────→ GitHub Pages
                                                  │
Browser parses HTML, applies CSS ←── HTML, CSS, JS and assets
and executes JavaScript
```

The developer server helps you edit quickly. Production hosting serves the prepared files. A visitor does not install npm or start Vite. Turning off your computer should not take a deployed GitHub Pages site offline.

Static hosting does **not** mean a motionless or non-interactive page. It means the host can respond with pre-existing files. Once delivered, JavaScript can still update the page. A server-side task such as privately sending mail would need a separate service.

### Predict a navigation problem

Compare `/#work` with `/projects/resume-builder/`. For the first address the browser requests `/` and handles the fragment locally. For the second it requests a different path from the host. If no file or routing strategy handles that path, the host may return a 404 before React runs. This is why the [architecture plan](../../docs/ARCHITECTURE.md) calls for a fresh-load test before introducing case-study pages.

## 5. Practice before reading the answers

1. A teammate says, “The working tree is clean, so the update is on GitHub.” What is missing from that reasoning?
2. A project has a repository URL but no demo. Describe the content, rendering decision and browser check in one sentence each.
3. A clipboard request is denied. What should remain usable? Why is immediately saying “Copied” incorrect?
4. The development page loads while a type check reports an error. Explain how both observations can be true.
5. Sketch the journey from a source edit to a visitor. Circle what runs on the visitor’s machine.

<details>
<summary>Compare your answers</summary>

1. Clean only describes the working tree and index relative to the current commit. Check the branch and compare the relevant commit with the actual remote history before claiming it was pushed.
2. Store the source URL and allow the demo to be absent. Render only the source link. Tab to it and open it to verify its label and destination.
3. The visible address must remain selectable. Success depends on an asynchronous browser operation, not just on a click.
4. Transformation can remove type syntax and produce runnable JavaScript despite a separate diagnostic. Running one path also does not test every possible input.
5. Edit, review, verify, build and publish. The visitor’s browser requests the output, parses HTML, applies CSS and runs delivered JavaScript including React. It does not run the project’s build tools.

</details>

## 6. Interview rehearsal

**“If browsers run JavaScript, why do you need Node.js?”** Give a 30-second answer using two different machines: the one preparing the site and the one visiting it. Include one task that happens only during development or build, and one that depends on the visitor’s browser.

## 7. Checkpoint

- [ ] I can distinguish an import, a merge, a push and a deployment.
- [ ] I can explain when ordinary HTML is sufficient.
- [ ] I can identify content, state and failure behavior in the copy example.
- [ ] I can explain transformation versus type checking.
- [ ] I can trace a static page request without assuming a backend.

## Focused references

Pick the one that answers your remaining question:

- [Pro Git: Branches in a Nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell) — inspect the diagrams of moving branch pointers.
- [React: Thinking in React](https://react.dev/learn/thinking-in-react) — focus on the difference between props and state.
- [Vite: Features](https://vite.dev/guide/features.html) — find the TypeScript section and distinguish transpilation from checking.
- [GitHub: What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) — identify what the hosting service publishes.

**Stop here for M0.1.** Next is an environment assessment, not an installation. Bring one thing you observed in the Git output and one question you still have.
