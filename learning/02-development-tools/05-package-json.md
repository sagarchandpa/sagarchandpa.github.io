# 05 · The package manifest: `package.json`

[Library](../README.md) · [Previous: Version ranges](04-semantic-versioning.md) · [Glossary](../GLOSSARY.md)

**15 minutes · PowerShell and a text editor.** Goal: explain what `package.json` does, how npm recognizes a project, and why some files belong in Git while others do not.

## What problem does `package.json` solve?

In Lesson 04 we saw that two projects can use different Vite versions because each project declares its own tools. The place that declaration lives is `package.json`.

`package.json` is the project manifest. It tells npm (and tools built around npm) what this project is, which commands it exposes, and which packages it depends on. Without it, npm has no project-level record to install into, no scripts to run, and no place to save dependency declarations.

## How npm recognizes a project

npm looks for a `package.json` in the current working directory (and can also walk up parent directories for some operations). The practical rule for this portfolio: run npm commands from the repository root, where `package.json` lives.

```text
portfolio/                  ← npm project root (has package.json)
  package.json              ← manifest
  docs/
  learning/
  (node_modules/ later)     ← installed packages, recreated locally
  (package-lock.json later) ← exact resolved dependency tree
```

## Two ways to create it

The usual command is:

```powershell
npm init
```

It asks questions and writes `package.json`. `npm init -y` skips the questions and uses defaults.

For M1.1 we created the file manually instead. The reason is the learning goal: writing the fields yourself makes each field a decision, not a mystery default. Either method produces a normal `package.json` file.

## The fields we chose

Open `package.json` at the repository root and read it alongside this table:

```json
{
  "name": "sagarchandpa.github.io",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "description": "Personal portfolio for Sagar Chandpa — Frontend Developer.",
  "author": "Sagar Chandpa",
  "license": "MIT",
  "scripts": {}
}
```

| Field | What it means | Why we set it |
|---|---|---|
| `name` | Package identifier. For published packages it has naming rules; for a private project it still gives the project a clear identity. | Matches the repository/project name. |
| `version` | The project version using SemVer (`major.minor.patch`). | `0.1.0` marks an early, still-changing project (see Lesson 06 for version meaning). |
| `private` | When `true`, npm refuses to publish this package. | This is a website project, not a package for the npm registry. |
| `type` | How Node treats `.js` files by default. `"module"` means ES modules (`import`/`export`). | Aligns with modern tooling and the Vite/React setup we will add next. We will revisit it when the toolchain is in place. |
| `description` | Short human-readable summary. | Useful metadata; also makes the manifest self-describing. |
| `author` | Project author. | Basic project metadata. |
| `license` | License identifier for the project code. | Makes the repository's code license explicit. |
| `scripts` | Named commands you can run with `npm run <name>`. | Empty for now. We will add scripts when we introduce tools such as Vite and TypeScript. |

**What we did not add:** `dependencies` and `devDependencies`. Those appear when we install packages. Adding them now would be pretending we have dependencies we do not.

## Experiment · Inspect the manifest

From the repository root (after M1.1 is applied locally), try:

```powershell
npm pkg get name version private type
Get-Content package.json
```

`npm pkg get` reads fields through npm. `Get-Content` shows the actual file. Both should agree.

**Also try:** run `npm pkg get name` from a different folder that has no `package.json`. The error is not a broken npm installation — it means npm cannot find a manifest in that context.

## Why `.gitignore` matters

Some files belong in Git because they are source decisions. Others should be recreated or kept local.

| File / folder | Commit it? | Why |
|---|---|---|
| `package.json` | Yes | Declares project metadata, scripts and intended dependencies. |
| `package-lock.json` | Yes, once it exists | Records the exact resolved dependency tree so installs are repeatable. |
| `node_modules/` | No | Installed copy of dependencies; large, machine-generated, reproducible. |
| `dist/` | No | Build output; generated from source. |
| `.env` files | No | Can contain local secrets or machine-specific values. |
| `npm-debug.log*`, `*.log` | No | Local debug output. |
| `.DS_Store`, `Thumbs.db` | No | OS-generated clutter. |

The portfolio `.gitignore` is intentionally small right now. It ignores the files we know we do not want to commit, without guessing every future tool.

**Important:** `.gitignore` prevents untracked files from being added accidentally. It does not remove files that Git already tracks.

## Checkpoint

- [ ] I can explain what `package.json` is for.
- [ ] I can tell the difference between `npm init` and writing the file manually.
- [ ] I can explain why `private: true` matters for this project.
- [ ] I can explain why `node_modules/` is ignored but `package-lock.json` (later) should be committed.
- [ ] I know the site is still not runnable, and why.

## Interview rehearsal

**“Why commit `package-lock.json` but not `node_modules/`?”** Answer in two parts: what each one contains, and who/what can reproduce one from the other. Mention that a lockfile helps two installs resolve the same dependency tree.

[package.json reference](https://docs.npmjs.com/cli/v11/configuring-npm/package-json) · [npm init](https://docs.npmjs.com/cli/v11/commands/npm-init) · [npm pkg](https://docs.npmjs.com/cli/v11/commands/npm-pkg)

**Next:** introduce Vite as the first development dependency (M1.2).
