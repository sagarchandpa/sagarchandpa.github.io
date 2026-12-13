# 05 · Which npm did PowerShell run?

[Library](../README.md) · [Previous: npm and npx](02-npm-and-npx.md) · [Glossary](../GLOSSARY.md)

**10 minutes · Windows PowerShell.** Goal: explain why `Get-Command npm` can show `npm.ps1` while `where.exe npm` lists `npm` and `npm.cmd`.

## Trace the launcher

```text
PowerShell: npm --version → npm.ps1 ──┐
                                      ├→ node.exe → npm CLI → version
Explicit:   npm.cmd --version ────────┘
```

This is the expected arrangement for the assessed installation, not a universal layout. A shim forwards arguments to the program doing the work. Multiple launchers in one directory are not by themselves evidence of multiple npm installations.

**PATH** is an ordered list of search directories. A shell inherits its environment when it starts, so an existing terminal may not reflect a later installer change. **PATHEXT** helps Windows tools decide which extensions to try when a command omits one.

PowerShell also understands aliases, functions, cmdlets and PowerShell scripts. `Get-Command` asks PowerShell what it would resolve. `where.exe` searches for files using its own rules, including the current directory and PATH. Neither is a complete inventory of every installed copy. Plain `where` can be an alias for `Where-Object`, a filtering command.

## Experiment · Compare the evidence

```powershell
Get-Alias where
Get-Command npm -All | Select-Object CommandType, Name, Source
where.exe npm
npm --version
npm.cmd --version
```

Expect `Where-Object` for the alias in a standard session. During assessment, PowerShell chose `npm.ps1` and `where.exe` listed two other launchers. If both version commands reach the same npm installation, expect `11.13.0` on the assessed setup. Matching versions alone do not prove identical paths.

**Second comparison:** `Get-Command code` may report launcher metadata such as `0.0.0.0`. `code --version` asks the application for its version. The observed application was 1.150.0 x64. Neither number reports Node’s architecture.

## Troubleshoot without guessing

| Observation | First check |
| --- | --- |
| A new terminal works but an old one fails | Compare how each resolves the name; the older shell may have inherited an earlier PATH. |
| The command runs but reports an unexpected version | Compare `Get-Command node -All` with `node -p 'process.execPath'`. |
| A script is found but execution is denied | Record the exact error and review the applicable policy with the administrator. Do not weaken policy just to silence the error. |
| The command works but cannot find a project file | Check `Get-Location`. Finding the executable and finding the project are separate operations. |

## Exercise · Is the executable missing?

You run `npm` in the home directory and it reports its version. You move to the portfolio and a project command complains about a missing manifest. Should you edit PATH?

<details>
<summary>Answer</summary>

No. The CLI already executed. Verify the directory and expected files. M0.2 intentionally contains no `package.json`; creating one is a separate milestone. Reinstalling npm would not supply the project’s missing scripts.

</details>

**Interview:** What evidence would distinguish three launchers for one tool from two conflicting installations? Compare resolved paths, the selected launcher and actual version outputs, not just the count of search results.

[PowerShell command precedence](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_command_precedence) · [Windows where](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/where)

[Next: Semantic versioning →](04-semantic-versioning.md)
