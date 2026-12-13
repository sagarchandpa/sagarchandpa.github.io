# 04 · One machine, two versions of Vite

[Library](../README.md) · [Previous: Node.js](01-nodejs.md) · [Glossary](../GLOSSARY.md)

**15 minutes · No installation.** Goal: choose where a tool belongs and explain how another developer can reproduce the environment.

## Start with a conflict

Project A expects Vite 6. Project B expects Vite 7. If both invoke a single global Vite binary, upgrading it for B can change A without changing a line of A’s source. How could a reviewer discover that change from A’s Git history? They probably could not.

Instead, declare the build tool in each project. This is an illustration, **not the current repository**:

```text
                  compatible Node runtime
                      /            \
            Project A               Project B
            package.json            package.json
            package-lock.json       package-lock.json
            node_modules/.bin/vite  node_modules/.bin/vite
                  ↓                       ↓
                Vite 6                  Vite 7
```

When an npm script invokes `vite`, npm adds local package executable directories to the script’s PATH. The shell finds the project tool before a normal global installation. A bare `vite` command in an ordinary terminal may resolve differently. On Windows these executables often have `.cmd` launchers.

## What travels through Git?

| Item | What it answers | Usual policy for this application |
| --- | --- | --- |
| `package.json` | Which tools, libraries, acceptable versions and scripts are intended? | Commit |
| `package-lock.json` | Which dependency tree was resolved, including indirect dependencies? | Commit and review changes |
| `node_modules/` | What packages are installed on this machine? | Recreate locally; do not commit |

React is typically a direct application dependency. Vite is typically a development dependency needed to build or serve the project locally. A package that Vite itself depends on is transitive from the application’s perspective. Development dependencies still matter on a build runner even if the static host does not need them after publication.

## Choose the operation

- `npm view` reads registry metadata. It does not add a project dependency.
- `npm install` resolves and installs dependencies and can update the lockfile. Adding a named package can also change the manifest.
- `npm ci` expects a compatible committed lockfile, removes an existing `node_modules` and installs without rewriting the manifest or lockfile. It fails on a manifest/lock mismatch instead of silently repairing it.
- `npm run dev` executes the project’s named `dev` script. Its meaning comes from the manifest, not from React.
- `npx` uses npm’s package execution mechanism. It can use a locally available executable or obtain a package in npm’s cache. It is **not** a safe preview of an unfamiliar program: it can run code.

These are explanations, not steps to run today. At M0.2 there is no package manifest. The only exercise below uses version flags.

## Experiment · Why do these numbers match?

```powershell
node --version
npm --version
npx --version
```

Observed: `v24.16.0`, `11.13.0`, `11.13.0`. Modern npx ships with npm, so matching npm and npx versions are expected here. Node is independently versioned. None of these outputs identifies the local Vite version.

## Exercise · Review a teammate’s change

A teammate changes the declared Vite range from 6 to 7 but leaves the lockfile resolving 6. Their laptop starts a server because an old global command still works. Should the team accept the change?

<details>
<summary>Review decision</summary>

Not yet. The lock does not satisfy the manifest. Ask for a deliberate dependency update, review both files, verify the selected Node version and test a clean installation using the agreed npm settings. Run the project’s own checks and build, not a machine-specific global command. A lockfile reduces variation but cannot make incompatible operating systems or runtimes identical.

</details>

**Interview:** Why is it reasonable to install Node once, yet declare Vite independently in each project? What would change if the projects needed incompatible Node versions?

[Package manifest](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) · [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci) · [npx](https://docs.npmjs.com/cli/v11/commands/npx)

[Next: PowerShell and PATH →](03-environment-and-path.md)
