# 02 · Same engine, different surroundings

[Library](../README.md) · [Previous: Project overview](01-project-overview.md) · [Glossary](../GLOSSARY.md)

**15 minutes · Node.js and a browser.** Goal: predict whether code returns a value or throws, then explain which part of the environment is responsible.

## Why can Chrome find a heading but Node cannot?

Read `document.getElementById('header')` as three operations: look up `document`, get the method, then call it with an ID. A missing **element** in a browser document gives `null`. A missing **document binding** in ordinary Node.js gives a `ReferenceError` before the method can run.

```text
                JavaScript expression
                         │
                  V8 executes it
                  /            \
 Chrome page                     Node.js process
 document → Blink DOM            process → Node runtime information
 window → browser window         no browser document by default
```

ECMAScript defines how name lookup and method calls work. V8 implements those rules. The host chooses what objects to expose. Chrome connects JavaScript to Blink’s DOM through bindings; the JavaScript parser does not have a special rule for heading elements. Node provides a different set of capabilities. Both can expose `fetch` and timers even though neither feature is a core language operator like `typeof`.

## Experiment: predict before running

In PowerShell, each line starts a fresh Node process. The third deliberately fails; it changes no files.

```powershell
node -p 'typeof document'
node -p 'typeof process'
node -p 'document.body'
node -p 'typeof fetch'
```

In the developer console of a normal browser page, compare the expression `[typeof document, typeof process, typeof fetch]`. Do not include the `node -p` launcher there.

<details>
<summary>Expected results and the trap in the first line</summary>

On standard Node 24: `undefined`, `object`, a `ReferenceError`, then `function`. On an ordinary browser page without a process shim: `['object', 'undefined', 'function']`.

`typeof` returns a **string**. For a directly referenced name that cannot be resolved, it returns the string `"undefined"`. It does not need an actual document. But `typeof document.body` still needs to resolve the base object to get its property, so it throws when `document` is missing. The Node console may print the string without quotation marks.

</details>

## Three meanings of “not available yet”

Try each command separately. Why does the second fail while the others finish?

```powershell
node -p 'typeof missingPortfolioName'
node -e 'console.log(typeof title); let title = 1;'
node -e 'let title; console.log(typeof title);'
```

<details>
<summary>Reveal the scope timeline</summary>

1. No binding exists: the special `typeof` rule returns `"undefined"`.
2. The block already has a `title` binding, but it is uninitialized until the declaration executes. Reading it, even through `typeof`, throws `ReferenceError`. This interval is the **temporal dead zone**.
3. The declaration has executed. The variable contains the value `undefined`, so its type string is `"undefined"`.

The same output for 1 and 3 does not imply the same binding exists. A direct read would fail in 1 but succeed in 3.

</details>

## Apply it to the portfolio

A future Copy email button needs a usable clipboard method, not merely a browser-like global. Check the capability and handle a rejected write. A browser may expose the method and deny permission. Keep the visible email selectable even on failure.

**Testing decision:** A Node test can check logic that chooses a feedback message. A DOM implementation such as jsdom can let a component test inspect the button label. That does not establish that the button fits at a narrow width, or that a real browser grants clipboard access. Use a browser for those questions. No test library is needed today.

## Interview rehearsal

**Can a site be static and still run React?** Explain the difference between hosting files and executing downloaded JavaScript. A good answer accounts for why component behavior remains after JSX transformation and why turning off the build machine does not stop a deployed site.

**Check yourself:** Explain one case that returns `null`, one that returns the string `"undefined"`, and one that throws. Do not use the word “missing” without specifying what is missing.

[MDN: typeof and undeclared variables](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof) · [Node vs browser](https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser) · [jsdom limitations](https://github.com/jsdom/jsdom#unimplemented-parts-of-the-web-platform)

[Next: Inspect a Node.js process →](../02-development-tools/01-nodejs.md)
