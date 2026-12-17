# 03 · Copy email with useful feedback

[Library](../README.md) · [Previous: Typed content and honest UI](02-typed-content.md) · [Glossary](../GLOSSARY.md)

**20–30 minutes · browser and a text editor.** Goal: request a clipboard write, handle failure, and tell the visitor what happened.

## Start with the user’s goal

A visitor may want to copy an email address into another app. Keep the normal `mailto:` link available too: it is a useful direct contact path and a dependable alternative if copying is unavailable.

The button is an enhancement, not a replacement for the link.

## The modern Clipboard API

The browser exposes clipboard writing through `navigator.clipboard.writeText()`:

```ts
await navigator.clipboard.writeText(email);
```

This returns a Promise. It can reject if permission is denied or the browser does not allow the operation. Clipboard access is generally restricted to secure contexts, such as HTTPS (and localhost during development), and should follow a user action like a button click.

Because it is asynchronous, the handler uses `async`/`await`. On success, React state changes the status message:

```ts
setCopyStatus('Email address copied to clipboard.');
```

## Handle failure without trapping the visitor

The portfolio tries the modern API first. If it is unavailable or fails, a small legacy fallback selects a temporary textarea and calls `document.execCommand('copy')`. This older command is deprecated and is only a compatibility fallback; it is not the preferred API.

If both methods fail, the interface says automatic copying did not work. The email link remains visible, and the visitor can manually select the address.

Never announce success before a copy operation actually succeeds.

## Accessible feedback

The status paragraph uses `role="status"` and `aria-live="polite"`. Screen readers can announce the changed message without moving keyboard focus away from the button. Keep the feedback concise and do not rely on color alone.

## Try it

1. Run `npm run dev` in a modern browser on localhost.
2. Activate **Copy email** with a mouse, then paste into a text editor.
3. Repeat using only the keyboard; confirm focus remains on the button.
4. Observe the success message. Confirm the mailto link remains available.
5. In browser developer tools, test with clipboard access blocked if your browser provides that setting. Check that the UI reports failure rather than success and still offers the email link.
6. Run `npm run typecheck`.

Browser permission controls differ, so a blocked-permission test may need to be performed in a separate browser profile or browser-specific settings.

## Checkpoint

- [ ] I can explain why `writeText()` is awaited.
- [ ] I can explain why clipboard access may fail.
- [ ] I can distinguish the modern Clipboard API from the legacy fallback.
- [ ] I can explain how `role="status"` helps communicate a result.
- [ ] I can explain why the mailto link stays visible.

[MDN: Clipboard.writeText()](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/writeText) · [MDN: `execCommand()`](https://developer.mozilla.org/en-US/docs/Web/API/Document/execCommand) · [WAI-ARIA: Status role](https://www.w3.org/TR/wai-aria-1.2/#status)
