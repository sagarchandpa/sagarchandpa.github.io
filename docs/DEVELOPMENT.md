# Development and review

[Home](../README.md) · [Roadmap](ROADMAP.md) · [Learning guide](../learning/README.md)

## One reviewable change

1. State the problem, the files affected, the intended visible difference and the main risk. Agree on scope before a substantial change.
2. Start from the latest supplied snapshot or files. If local edits exist, obtain their latest contents before editing. Never reconstruct unseen files.
3. Change only what the requirement needs. Explain the important lines and connect new concepts to a lesson or focused reference.
4. Verify what can be observed. Distinguish checks performed in the development workspace from checks still needed on the local machine.
5. Review the diff, try the behavior and explain why it works. Resolve surprises before beginning another change.

## Watcher handoff

Project Watcher 3.5.0 handles local imports for project `portfolio`. Its generated project instructions are authoritative. To retrieve them without overwriting the clipboard:

```powershell
watcher instructions -p portfolio --no-copy
```

This project uses **review mode** (`watcher mode review -p portfolio`). Each agent-delivery ZIP is applied to the current branch but **not committed** automatically. Review the changes in Git (or with Watcher), then commit with `watcher approve -p portfolio` (or Git) when the change is understood and correct.

With Watcher running, download the single update ZIP into the watched folder. Let Watcher process it; do not manually extract over the repository. Check the report for the project, branch and changed files. If an import fails, share the exact feedback before retrying. Do not blindly apply a second copy.

Useful commands:

```powershell
watcher where -p portfolio
watcher show -p portfolio --diff
watcher approve -p portfolio
```

## Reviewing M0.1 locally

From the portfolio repository after the import, review what changed. In **review mode** (current), Watcher applies the files to the working tree but does not commit them yet, so inspect the diff first (`git diff` or `watcher show -p portfolio --diff`) and commit when ready (`watcher approve -p portfolio`, or Git). In commit mode, Watcher creates the commit automatically.

After the change is committed, compare the branch and commit with the import report:

```powershell
git status
git log -1 --oneline
git show --stat HEAD
```

`HEAD` means the currently checked-out commit. If it is not the import, review the commit ID from the report instead. Expect ten added Markdown documents and no application files. Open `README.md` in Markdown preview and follow both the project and learning paths. Check that every claim distinguishes current work from future work.

A clean working tree means there are no pending changes reported by Git. It does not establish that the content is correct. Likewise, an import commit is not a merge, a push or a website deployment. Review each step separately.

## Later application checks

Document actual commands only after scripts exist. For UI changes verify keyboard use, visible focus, small-screen behavior and failure states, alongside relevant automated checks. Record a decision when changing an architectural constraint, not for every small edit.
