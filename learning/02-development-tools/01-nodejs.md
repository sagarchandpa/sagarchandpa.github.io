# 03 · Inspect a Node.js process

[Library](../README.md) · [Previous: Runtimes](../01-foundations/02-javascript-runtimes.md) · [Glossary](../GLOSSARY.md)

**15 minutes · PowerShell.** Goal: distinguish the installed program, a running process and its working directory. No files to create.

## One executable, many processes

`node.exe` is a program on disk. Running it starts a process. Two terminals can run the same executable at once, from different directories, with different arguments. This explains how one Node installation can run tools for multiple projects.

```text
PowerShell → node.exe → running Node process
                         ├─ V8: evaluates JavaScript
                         ├─ Node APIs: process, files, HTTP
                         └─ libuv: event loop and asynchronous I/O support
```

V8 does not need to know how Windows opens a file. Node exposes a file API and coordinates native work. Some I/O uses operating system notifications; other operations, including many asynchronous filesystem calls, use a worker pool. A callback still needs a chance to run on the JavaScript thread. A long synchronous computation can delay it.

## Experiment 1 · Evaluation versus output

```powershell
node -e '2 + 3'
node -p '2 + 3'
node -e 'console.log(2 + 3)'
```

The first command evaluates an expression but prints nothing. The second prints `5` because `-p` prints the result. The third prints `5` because your code explicitly logs it. No output does not imply no execution.

## Experiment 2 · Locate the program and the project

Run these from the portfolio root. Keep the paths local; you need not publish them.

```powershell
node -p 'process.version'
node -p 'process.execPath'
node -p 'process.cwd()'
node -p 'process.platform'
node -p 'process.arch'
node -p 'process.versions.v8'
node -p 'process.versions.uv'
```

Expect `v24.16.0` for the assessed installation, a path ending in `node.exe`, then your repository path. `win32` identifies Windows even on a 64-bit machine. `process.arch` describes the Node binary, not PowerShell or VS Code. The final values identify separately versioned runtime components. Inspect `node -p 'process.versions'` to find OpenSSL as well.

**Exercise:** Open a second terminal in another folder. Which of `execPath` and `cwd()` should change if the same Node installation is selected?

<details>
<summary>Answer and diagnostic use</summary>

Only `cwd()` should change. When a tool cannot find a relative file, check the working directory before reinstalling it. If `execPath` changes too, compare command resolution in both shells. Some version managers select different installations per directory.

</details>

## Experiment 3 · A timer is not a deadline

```powershell
node -e 'console.log(1); setTimeout(() => console.log(2), 0); console.log(3)'
```

<details>
<summary>Predict the order, then reveal</summary>

`1`, `3`, `2`. Registering the timer schedules work; it does not interrupt the current synchronous code. A pending referenced timer also keeps this short process alive long enough for its callback. A development server likewise keeps listening instead of exiting after printing its address.

</details>

## What this means for the portfolio

Node will run local tooling. A build runner can run the same tooling elsewhere. GitHub Pages then serves files, and the visitor’s browser executes the application. The visitor does not need your local Node installation.

Node 24 belongs to a long-term support (LTS) line. Check both the supported release schedule and current patch guidance before adopting a runtime. An LTS label alone neither verifies a package’s requirements nor promises that every historical patch is current.

**Interview:** If V8 executes JavaScript, what does Node add? Name one API, one runtime service and one observation from these commands.

[Node CLI flags](https://nodejs.org/api/cli.html) · [Process reference](https://nodejs.org/api/process.html) · [Release schedule](https://nodejs.org/en/about/previous-releases)

[Next: npm and npx →](02-npm-and-npx.md)
