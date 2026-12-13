# 06 · Is this Node.js version compatible?

[Library](../README.md) · [Previous: PowerShell](03-environment-and-path.md) · [Glossary](../GLOSSARY.md)

**15 minutes · Offline exercise with optional registry lookup.** Goal: make a compatibility decision from package metadata rather than an upgrade banner.

## Read the version before the range

```text
24 . 16 . 0
 ↑    ↑   ↑
major │   patch: compatible fix
      minor: compatible functionality
```

For a stable public API following SemVer, a breaking change requires a major bump. Compare numeric fields from left to right: `22.9.0` is older than `22.12.0`, even though a text comparison can mislead you. A version number communicates intent, not proof that there are no bugs.

SemVer defines version meaning and ordering. npm adds a language for selecting sets of versions. For ordinary stable releases:

| npm expression | Allowed versions |
| --- | --- |
| `2.5.3` | Exactly 2.5.3 |
| `~2.5.3` | At least 2.5.3 but below 2.6.0 |
| `^2.5.3` | At least 2.5.3 but below 3.0.0 |
| `^0.5.3` | At least 0.5.3 but below 0.6.0 |
| `>=22.12.0` | 22.12.0 or higher, with no stated upper limit |

Caret preserves the leftmost nonzero component for these complete versions. That is why the `0.x` example differs. Prereleases have additional matching rules; use stable versions for this exercise.

## Reconstruct the portfolio decision

Recorded on 2026-12-13: Node `24.16.0`, Vite `8.4.2` and create-vite `9.4.0`. The latter two versions came from registry queries, **not installed packages**. The scaffolder creates a starting project; Vite serves and builds it. They are distinct packages and need not share a major version.

Both packages reported the same Node engine requirement. Read the double pipe as **OR**:

```text
^20.19.0 || >=22.12.0
    │             │
    │             └── 22.12.0 onward (includes 24.16.0)
    └── 20.19.0 up to, but not including, 21.0.0
```

The first interval rejects 24.16.0. The second accepts it. One match is sufficient for this expression. We must still check **each package** independently: a project must satisfy all its required tools, not just one.

## Experiment · Inspect without installing

These optional PowerShell queries read public registry metadata. They require network access. Pin the queried versions to reproduce the assessment instead of following a moving tag.

```powershell
node --version
npm view vite@8.4.2 version engines
npm view create-vite@9.4.0 version engines
```

Compare with `npm view vite@latest version engines` if you want to see the current registry selection. `latest` is a movable label; it might no longer select 8.4.2. A registry error is not evidence that Node is incompatible. Read the error before drawing a conclusion.

## Exercise · Which versions pass?

For the recorded expression, classify `20.18.9`, `20.19.0`, `21.7.3`, `22.11.0`, `22.12.0` and `24.16.0`. Which rejected example is newer than an accepted one?

<details>
<summary>Answers and reasoning</summary>

| Version | Result | Why |
| --- | --- | --- |
| 20.18.9 | No | Below both lower bounds |
| 20.19.0 | Yes | First interval begins here |
| 21.7.3 | No | Outside 20.x and below 22.12.0 |
| 22.11.0 | No | Still below the second lower bound |
| 22.12.0 | Yes | Second interval begins here |
| 24.16.0 | Yes | Above the second lower bound |

Both 21.7.3 and 22.11.0 are newer than 20.19.0 but rejected. “Newer” alone is not a compatibility rule.

</details>

## Does npm need upgrading?

The observed notice offered npm 12.2.3 instead of 11.13.0. That is a **different package** from Node, and a new major release. Neither quoted engine expression requires that update. Review support, security guidance, release notes and project constraints before changing tools. Keep upgrades separate so a regression has an identifiable cause.

**Interview:** What have we proved? The assessed Node version satisfies the two declared engine ranges. We have not tested dependency installation, type checking, the production build or the resulting UI. Those require a real project and separate checks.

[SemVer specification](https://semver.org/) · [npm range syntax](https://docs.npmjs.com/cli/v11/using-npm/semver) · [npm view](https://docs.npmjs.com/cli/v11/commands/npm-view)

**Checkpoint:** Explain why a numerically higher version can fail and why a successful engine check is not a successful build. Stop before scaffolding. [Return to the delivery roadmap](../../docs/ROADMAP.md).
